"""
TinySprout (小芽英语) — 自然流畅真人感语音包生成脚本（无降速不变调）
默认使用微软最新高表现力神经语音: en-US-AvaNeural (Expressive, Caring, Pleasant, Friendly)
同时在 audio/samples/ 下生成 4 个音色试听对比文件，方便家长挑选最喜欢的声音！

运行:
  python generate_unit1_natural.py
  或切换声音: python generate_unit1_natural.py --voice en-GB-HollieNeural
"""

import asyncio
import sys
from pathlib import Path
import edge_tts

BASE_DIR = Path(__file__).parent
AUDIO_DIR = BASE_DIR / "audio"
SAMPLE_DIR = AUDIO_DIR / "samples"

DEFAULT_VOICE = "en-US-AvaNeural"  # Expressive, Caring, Pleasant, Friendly
RATE = "+0%"   # 原生自然流畅语速，不拉伸不僵硬
PITCH = "+0Hz" # 原生自然音色，不变调不机械

SAMPLE_TEXT = "Oh, hello darling! Touch your nose and clap your hands! Look, a big red apple! Brilliant job!"

SAMPLES = [
    ("sample_ava_expressive.mp3", "en-US-AvaNeural"),
    ("sample_emma_cheerful.mp3", "en-US-EmmaNeural"),
    ("sample_ana_cute_kid.mp3", "en-US-AnaNeural"),
    ("sample_hollie_british.mp3", "en-GB-HollieNeural"),
]

# Unit 1 (Body Parts) 完整 20 分钟课程音频
U1_WORDS = [
    ("head", "head", "Head! Touch your head!"),
    ("hair", "hair", "Hair! Soft, lovely hair!"),
    ("eye", "eye", "Eye! Open your eyes!"),
    ("ear", "ear", "Ear! Listen with your ears!"),
    ("nose", "nose", "Nose! Touch your nose!"),
    ("mouth", "mouth", "Mouth! Open your mouth and smile!"),
    ("face", "face", "Face! Wash your happy face!"),
    ("hand", "hand", "Hand! Wave your hand, hello!"),
    ("finger", "finger", "Finger! Wiggle your little fingers!"),
    ("arm", "arm", "Arm! Give me a big hug!"),
    ("leg", "leg", "Leg! Shake your legs!"),
    ("foot", "foot", "Foot! Stamp your foot!"),
]

U1_SENTENCES = [
    ("u1_sent_0", "Look at my eyes!"),
    ("u1_sent_1", "Touch your nose!"),
    ("u1_sent_2", "Clap your hands!"),
    ("u1_sent_3", "Ouch! My knee!"),
]

U1_STORY = [
    ("u1_story_0", "Hello! Today is Body Parts day!"),
    ("u1_story_1", "Look! Sprout Bunny sees a round head."),
    ("u1_story_2", "Wow! And soft, lovely hair! Look at my eyes!"),
    ("u1_story_3", "Hooray! We love Body Parts! Bye-bye!"),
]

U1_COMMON = [
    ("u1_intro", "Hello, little friend! Welcome to Body Parts! Let's meet all the words together!"),
    ("praise_yay", "Hooray! Brilliant job!"),
    ("try_again", "Oh, close! Look at the glowing one, have another go!"),
    ("yummy", "Yummy! Thank you so much!"),
    ("hello", "Hello! I am Sprout Bunny! Let's play English together!"),
    ("hero_say", "Hello, little friend! Tap a unit to start playing!"),
    ("chat_greet", "Hello, darling! I am Sprout Bunny! Do you like apples or bananas?"),
]


async def save_mp3(path: Path, text: str, voice: str):
    try:
        comm = edge_tts.Communicate(text=text, voice=voice, rate=RATE, pitch=PITCH)
        await comm.save(str(path))
        if not path.exists() or path.stat().st_size == 0:
            raise RuntimeError("Empty audio file")
        print(f"  [完成] {path.name} ({voice})")
    except Exception:
        if path.exists() and path.stat().st_size == 0:
            path.unlink(missing_ok=True)
        raise


async def main():
    voice = DEFAULT_VOICE
    if "--voice" in sys.argv:
        idx = sys.argv.index("--voice")
        if idx + 1 < len(sys.argv):
            voice = sys.argv[idx + 1]

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    SAMPLE_DIR.mkdir(parents=True, exist_ok=True)

    print("=== [1/2] 生成 4 款原生自然音色试听对比 ===")
    for fname, v in SAMPLES:
        try:
            await save_mp3(SAMPLE_DIR / fname, SAMPLE_TEXT, v)
        except Exception as e:
            print(f"  [失败] {fname}: {e}")

    print(f"\n=== [2/2] 使用 {voice} 生成 Unit 1 完整流畅自然语音包 ===")
    tasks = []
    for wid, spoken, learn_text in U1_WORDS:
        tasks.append((wid, learn_text))
        tasks.append((f"quiz_{wid}", f"Where is your {spoken}?"))
        tasks.append((f"feed_{wid}", f"I want the {spoken}, please!"))
    tasks.extend(U1_SENTENCES)
    tasks.extend(U1_STORY)
    tasks.extend(U1_COMMON)

    failed = []
    for i, (key, text) in enumerate(tasks, 1):
        try:
            print(f"({i}/{len(tasks)})", end="")
            await save_mp3(AUDIO_DIR / f"{key}.mp3", text, voice)
        except Exception as e:
            print(f"  [失败] {key}.mp3: {e}")
            failed.append(key)

    print("\n" + "=" * 48)
    print(f"完成！成功 {len(tasks) - len(failed)} / {len(tasks)}")
    if failed:
        print("失败列表:", ", ".join(failed))


if __name__ == "__main__":
    asyncio.run(main())
