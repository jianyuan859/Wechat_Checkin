# tools/gen-audio.py —— 批量生成示范音频（edge-tts 合成 + 裁剪静音 + 降码率压包）
#
# 依赖：
#   pip install edge-tts av numpy
#
# 用法：
#   node tools/export-sentences.js            # 先导出句子清单
#   python tools/gen-audio.py                 # 默认为 16kHz / 16kbps
#   python tools/gen-audio.py --bitrate 24 --rate 24000   # 想音质好一点，注意主包 2MB 上限
#
# 已存在的文件会跳过，加新句子后直接跑一遍即可，不用全量重来。
# 跑完会顺手写出 data/audio-duration.js（句子 id → 示范音秒数），评分时用来做语速基准。
import asyncio
import json
import os
import sys

import av
import edge_tts
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, 'tools', '_sentences.json')
OUTDIR = os.path.join(ROOT, 'assets', 'audio')
DURATION_JS = os.path.join(ROOT, 'data', 'audio-duration.js')

# 想换音色改这里，可用音色：edge-tts --list-voices
VOICE = {
    'en': 'en-US-AriaNeural',
    'zh': 'zh-CN-XiaoxiaoNeural',
    'ja': 'ja-JP-NanamiNeural',
}


def arg_number(name, default):
    if name in sys.argv:
        return int(sys.argv[sys.argv.index(name) + 1])
    return default


bitrate = arg_number('--bitrate', 16)
RATE = arg_number('--rate', 16000)

sem = asyncio.Semaphore(6)
done = 0
failed = []


async def synth(item):
    global done
    path = os.path.join(OUTDIR, item['lang'], item['id'] + '.mp3')
    if os.path.exists(path) and os.path.getsize(path) > 800:
        done += 1
        return
    os.makedirs(os.path.dirname(path), exist_ok=True)

    for attempt in range(3):
        try:
            async with sem:
                await edge_tts.Communicate(item['text'], VOICE[item['lang']]).save(path)
            done += 1
            if done % 20 == 0:
                print(f'已合成 {done}', flush=True)
            return
        except Exception as e:
            if attempt == 2:
                failed.append((item['id'], str(e)))
            else:
                await asyncio.sleep(1 + attempt)


def decode_pcm(path):
    """把音频解成 16kHz 单声道 16bit 的 numpy 数组"""
    src = av.open(path)
    resampler = av.AudioResampler(format='s16', layout='mono', rate=RATE)
    chunks = []
    for frame in src.decode(src.streams.audio[0]):
        for rf in resampler.resample(frame):
            chunks.append(rf.to_ndarray().reshape(-1))
    for rf in resampler.resample(None):
        chunks.append(rf.to_ndarray().reshape(-1))
    src.close()
    if not chunks:
        return np.zeros(0, dtype=np.int16)
    return np.concatenate(chunks)


def trim(pcm, pad_sec=0.06):
    """剪掉首尾静音，避免每句都带一截空白（能省 10%~20% 体积）"""
    if pcm.size == 0:
        return pcm
    peak = int(np.abs(pcm).max())
    if peak < 200:
        return pcm
    thresh = max(200, int(peak * 0.03))
    loud = np.where(np.abs(pcm) > thresh)[0]
    if loud.size == 0:
        return pcm
    pad = int(pad_sec * RATE)
    start = max(0, int(loud[0]) - pad)
    end = min(pcm.size, int(loud[-1]) + pad)
    return pcm[start:end]


def encode(pcm, path):
    """重编码成低码率单声道 mp3，人声依然清楚"""
    tmp = path + '.tmp'
    out = av.open(tmp, 'w', format='mp3')
    stream = out.add_stream('mp3', rate=RATE)
    stream.bit_rate = bitrate * 1000
    stream.layout = 'mono'

    frame = av.AudioFrame.from_ndarray(pcm.reshape(1, -1), format='s16', layout='mono')
    frame.sample_rate = RATE
    for packet in stream.encode(frame):
        out.mux(packet)
    for packet in stream.encode(None):
        out.mux(packet)

    out.close()
    os.replace(tmp, path)


def process(path):
    pcm = trim(decode_pcm(path))
    encode(pcm, path)
    return round(pcm.size / RATE, 2)


async def main():
    if not os.path.exists(MANIFEST):
        print('缺少 tools/_sentences.json，先跑 node tools/export-sentences.js')
        return

    items = json.load(open(MANIFEST, encoding='utf-8'))
    await asyncio.gather(*[synth(i) for i in items])

    print(f'合成完成 {done}/{len(items)}，裁剪静音并压缩到 {RATE}Hz / {bitrate}kbps…', flush=True)

    durations = {}
    total = 0
    count = 0
    for item in items:
        path = os.path.join(OUTDIR, item['lang'], item['id'] + '.mp3')
        if not os.path.exists(path):
            continue
        try:
            durations[item['id']] = process(path)
            total += os.path.getsize(path)
            count += 1
        except Exception as e:
            print('压缩失败', item['id'], e)

    lines = ['// 各句示范音时长（秒），由 tools/gen-audio.py 自动生成，评分时作为语速基准', 'module.exports = {']
    for k in sorted(durations):
        lines.append(f"  '{k}': {durations[k]},")
    lines.append('}')
    with open(DURATION_JS, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(lines) + '\n')

    print(f'共 {count} 个音频，合计 {total / 1024 / 1024:.2f} MB，时长表已写入 data/audio-duration.js')

    if failed:
        print('失败句子：')
        for f in failed:
            print('  ', f)


asyncio.run(main())