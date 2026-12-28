"""
TinySprout (小芽英语 S1) — 全 12 单元完整语音包批量生成脚本
统一使用用户选定的自然对话音色: en-US-EmmaNeural（开朗、清晰、像真人日常聊天）
原生零变调: rate="+0%", pitch="+0Hz"
自动解析 s1_data.js，生成全部词汇、提问、喂小兔、开场、绘本、感叹句、字母与通用鼓励语。
"""

import asyncio
import json
import re
import sys
from pathlib import Path
import edge_tts

BASE_DIR = Path(__file__).parent
DATA_JS = BASE_DIR / "s1_data.js"
AUDIO_DIR = BASE_DIR / "audio"

VOICE = "en-US-EmmaNeural"
RATE = "+0%"
PITCH = "+0Hz"
CONCURRENCY = 4  # 适度并发，加速生成且避免被限流


def parse_s1_units():
    """Safely extract units, words, sentences, letters from s1_data.js."""
    txt = DATA_JS.read_text(encoding="utf-8")
    # Split unit blocks by "id: 'u"
    blocks = re.split(r"\n  \{\s*\n    id: 'u", txt)[1:]
    units = []
    for blk in blocks:
        blk = "  {\n    id: 'u" + blk
        uid = re.search(r"id: '(u\d+)'", blk).group(1)
        num = int(re.search(r"num: (\d+)", blk).group(1))
        name_en = re.search(r"nameEn: '([^']+)'", blk).group(1)

        # Sentences
        sent_sec = re.search(r"sentences: \[(.*?)\],\s*words:", blk, re.S).group(1)
        sentences = []
        for m in re.finditer(r"en: (?:'((?:\\'|[^'])*)'|\"([^\"]*)\")", sent_sec):
            val = (m.group(1) if m.group(1) is not None else m.group(2)).replace("\\'", "'")
            sentences.append(val)

        # Letters
        let_sec = re.search(r"letters: \[(.*?)\],\s*songs:", blk, re.S).group(1)
        letters = []
        for m in re.finditer(r"upper: '([A-Z])'.*?word: '([^']+)'", let_sec):
            letters.append((m.group(1), m.group(2)))

        # Words
        word_sec = re.search(r"words: \[(.*?)\n    \]", blk, re.S).group(1)
        words = []
        for m in re.finditer(r"id: '([^']+)',\s*en: '([^']+)',\s*zh: '[^']+',\s*emoji: '[^']+',\s*phrase: '([^']+)'", word_sec):
            words.append((m.group(1), m.group(2), m.group(3)))

        units.append({
            "id": uid,
            "num": num,
            "nameEn": name_en,
            "sentences": sentences,
            "letters": letters,
            "words": words,
        })
    return units


def build_tasks(units):
    tasks = {}  # key -> text (deduplicated)

    # Common phrases
    tasks["hello"] = "Hello! I am Sprout Bunny! Let's play English together!"
    tasks["hero_say"] = "Hello, little friend! Tap a unit to start playing!"
    tasks["praise_yay"] = "Hooray! Brilliant job!"
    tasks["try_again"] = "Oh, close! Look at the glowing one, have another go!"
    tasks["yummy"] = "Yummy! Thank you so much!"
    tasks["chat_greet"] = "Hello, darling! I am Sprout Bunny! Do you like apples or bananas?"

    for u in units:
        uid = u["id"]
        name_en = u["nameEn"]
        # Unit intro
        tasks[f"{uid}_intro"] = f"Hello, little friend! Welcome to {name_en}! Let's meet all the words!"

        # Sentences
        for i, s in enumerate(u["sentences"]):
            tasks[f"{uid}_sent_{i}"] = s

        # Story pages (matches simplified zero-base buildStoryPages in index.html)
        w0 = u["words"][0][1]
        w1 = u["words"][1][1]
        tasks[f"{uid}_story_0"] = f"Hi! {w0.capitalize()}!"
        tasks[f"{uid}_story_1"] = f"My {w0}!"
        tasks[f"{uid}_story_2"] = f"Hi! {w1.capitalize()}!"
        tasks[f"{uid}_story_3"] = "Yay! Bye-bye!"

        # Letters
        for upper, word in u["letters"]:
            tasks[f"letter_{upper.lower()}"] = f"{upper}! {upper} is for {word}!"

        # Words
        for wid, en, phrase in u["words"]:
            if wid not in tasks:
                tasks[wid] = f"{en.capitalize()}! {phrase}"
                tasks[f"quiz_{wid}"] = f"Where is {en}?"
                tasks[f"feed_{wid}"] = f"I want {en}, please!"

    return list(tasks.items())


async def synth_one(sem, key, text, force, stats, total):
    out = AUDIO_DIR / f"{key}.mp3"
    if out.exists() and out.stat().st_size > 0 and not force:
        stats["skipped"] += 1
        return
    async with sem:
        for attempt in range(2):
            try:
                comm = edge_tts.Communicate(text=text, voice=VOICE, rate=RATE, pitch=PITCH)
                await comm.save(str(out))
                if not out.exists() or out.stat().st_size == 0:
                    raise RuntimeError("empty file")
                stats["done"] += 1
                if (stats["done"] + stats["skipped"]) % 25 == 0 or (stats["done"] + stats["skipped"]) == total:
                    print(f"进度: {stats['done'] + stats['skipped']}/{total} (新生成 {stats['done']}, 失败 {len(stats['failed'])})", flush=True)
                return
            except Exception as e:
                if out.exists() and out.stat().st_size == 0:
                    out.unlink(missing_ok=True)
                if attempt == 1:
                    stats["failed"].append((key, str(e)))
                    print(f"  [失败] {key}: {e}", flush=True)
                else:
                    await asyncio.sleep(1.0)


async def main():
    force = "--force" in sys.argv
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    units = parse_s1_units()
    print(f"已解析 {len(units)} 个单元。")
    tasks = build_tasks(units)
    print(f"共需生成 {len(tasks)} 条 {VOICE} 原生流畅 MP3（force={force}, 并发={CONCURRENCY}）...\n", flush=True)

    sem = asyncio.Semaphore(CONCURRENCY)
    stats = {"done": 0, "skipped": 0, "failed": []}
    await asyncio.gather(*(synth_one(sem, k, t, force, stats, len(tasks)) for k, t in tasks))

    print("\n" + "=" * 52)
    print(f"全部完成！成功新生成 {stats['done']}，跳过 {stats['skipped']}，失败 {len(stats['failed'])}")
    if stats["failed"]:
        print("失败文件:", [k for k, _ in stats["failed"][:20]])


if __name__ == "__main__":
    asyncio.run(main())
