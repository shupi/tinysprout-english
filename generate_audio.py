"""
TinySprout (小芽英语) — 英音童声 MP3 语音包批量生成脚本
使用微软免费的 edge-tts 神经语音: en-GB-MaisieNeural（活泼清脆的英国小女孩童声）

使用方法:
  1. pip install edge-tts
  2. python generate_audio.py
  生成完成后，MP3 文件会保存在 ./audio/ 目录下，打开 index.html 即可自动播放！
  如需重新覆盖生成全部文件，可运行: python generate_audio.py --force
"""

import asyncio
import os
import sys
from pathlib import Path

try:
    import edge_tts
except ImportError:
    print("未检测到 edge-tts，请先运行: pip install edge-tts")
    sys.exit(1)

VOICE = "en-GB-MaisieNeural"
RATE = "-8%"     # 略慢一点，更适合 3 岁半宝宝听清
PITCH = "+4Hz"   # 略微活泼明亮

AUDIO_DIR = Path(__file__).parent / "audio"

# 24 个主题高频词 (key -> 单词朗读短句)
WORDS = [
    ("apple", "apple", "Apple! A red apple!", False),
    ("banana", "banana", "Banana! A yellow banana!", False),
    ("orange", "orange", "Orange! A sweet orange!", False),
    ("strawberry", "strawberry", "Strawberry! Yummy strawberry!", False),
    ("grapes", "grapes", "Grapes! Purple grapes!", False),
    ("watermelon", "watermelon", "Watermelon! Big watermelon!", False),

    ("cat", "cat", "Cat! Meow! A cute cat!", False),
    ("dog", "dog", "Dog! Woof! A happy dog!", False),
    ("lion", "lion", "Lion! Roar! A big lion!", False),
    ("rabbit", "rabbit", "Rabbit! Hop, hop, rabbit!", False),
    ("duck", "duck", "Duck! Quack! Little duck!", False),
    ("elephant", "elephant", "Elephant! Big elephant!", False),

    ("car", "car", "Car! Beep beep! A car!", False),
    ("bus", "bus", "Bus! A big yellow bus!", False),
    ("train", "train", "Train! Choo choo! A train!", False),
    ("airplane", "airplane", "Aeroplane! Zoom! An aeroplane!", False),
    ("boat", "boat", "Boat! Sail the boat!", False),
    ("firetruck", "fire truck", "Fire truck! Wee-woo! Fire truck!", False),

    ("red", "red", "Red! Red like an apple!", True),
    ("blue", "blue", "Blue! Blue like the sky!", True),
    ("yellow", "yellow", "Yellow! Yellow like the sun!", True),
    ("green", "green", "Green! Green like a leaf!", True),
    ("pink", "pink", "Pink! Pretty pink!", True),
    ("purple", "purple", "Purple! Magic purple!", True),
]

EXTRA_PHRASES = [
    ("hello", "Hello! I am Sprout Bunny! Oh, how lovely! Let's play English together!"),
    ("hero_say", "Hello, little friend! Brilliant! Tap an island to have a go!"),
    ("praise_yay", "Hooray! Brilliant job!"),
    ("try_again", "Oh, have another go! You can do it!"),
    ("yummy", "Yummy! Thank you so much!"),
    ("chat_greet", "Hello, darling! I am Sprout Bunny! Do you like apples or bananas?"),
]


def build_tasks():
    tasks = []
    for wid, spoken_name, learn_text, is_color in WORDS:
        tasks.append((wid, learn_text))
        if is_color:
            tasks.append((f"quiz_{wid}", f"Where is {spoken_name}?"))
            tasks.append((f"feed_{wid}", f"I want {spoken_name}, please!"))
        else:
            tasks.append((f"quiz_{wid}", f"Where is the {spoken_name}?"))
            tasks.append((f"feed_{wid}", f"I want the {spoken_name}, please!"))
    tasks.extend(EXTRA_PHRASES)
    return tasks


async def synthesize(key: str, text: str, force: bool = False):
    out_path = AUDIO_DIR / f"{key}.mp3"
    if out_path.exists() and out_path.stat().st_size > 0 and not force:
        print(f"  [跳过] {out_path.name} 已存在")
        return
    try:
        communicate = edge_tts.Communicate(text=text, voice=VOICE, rate=RATE, pitch=PITCH)
        await communicate.save(str(out_path))
        if not out_path.exists() or out_path.stat().st_size == 0:
            raise RuntimeError("生成的音频文件为空")
        print(f"  [完成] {out_path.name}  <-  {text}")
    except Exception:
        if out_path.exists() and out_path.stat().st_size == 0:
            out_path.unlink(missing_ok=True)
        raise


async def main():
    force = "--force" in sys.argv
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    tasks = build_tasks()
    print(f"开始生成 {len(tasks)} 条英音童声 MP3（声音: {VOICE}）...")
    print(f"输出目录: {AUDIO_DIR}\n")

    failed = []
    for i, (key, text) in enumerate(tasks, 1):
        try:
            print(f"({i}/{len(tasks)})", end="")
            await synthesize(key, text, force=force)
        except Exception as e:
            print(f"  [失败] {key}.mp3 -> {e}")
            failed.append(key)

    print("\n" + "=" * 48)
    if failed:
        print(f"完成，但有 {len(failed)} 个失败: {', '.join(failed)}")
        print("可以检查网络后重新运行本脚本，已成功的文件会自动跳过。")
    else:
        print("全部语音生成成功！现在直接打开 index.html 就能听到超可爱的英音童声啦！")


if __name__ == "__main__":
    asyncio.run(main())
