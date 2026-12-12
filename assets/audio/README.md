# 示范音频（已内置 330 条）

按需求"预存音频优先"，这里已经放好了题库全部句子的朗读音：

| 语种 | 数量 | 音色 |
| --- | --- | --- |
| 英语 `en/` | 110 | en-US-AriaNeural |
| 中文 `zh/` | 110 | zh-CN-XiaoxiaoNeural |
| 日语 `ja/` | 110 | ja-JP-NanamiNeural |

- 格式：mp3，16kHz 单声道 16kbps（生成时剪掉首尾静音，人声够清楚，压过体积）
- 合计 1.42 MB，加上代码整个工程 1.57 MB，仍在主包 2 MB 限制内
- 命名规则：`assets/audio/{语种}/{句子id}.mp3`，句子 id 就是 `data/bank/*.js` 里的 `id`

## 加句子后怎么补音频

```bash
node tools/export-sentences.js                      # 把题库导成清单
python tools/gen-audio.py --bitrate 16 --rate 16000 # 只合成缺的，已有的自动跳过
```

跑完除了压缩音频，还会顺手写出 `data/audio-duration.js`（句子 id → 示范音秒数），评分时用来判断你读得快不快。所以换句子后记得把这个文件一起提交，否则那句会退化成按文字估时长。

依赖：`pip install edge-tts av numpy`。想换音色改 `tools/gen-audio.py` 顶部的 `VOICE` 表，`edge-tts --list-voices` 可以看全部音色。

## 注意

- 主包上限 2 MB，现在 330 句已经用掉 1.42 MB，再往上加句子就要把 `assets/audio` 挪到 CDN 或对象存储，`utils/speech.js` 里把本地路径换成远程 URL 即可，逻辑不用重写
- 文件缺失不影响运行，练习页会提示"这句还没有示范音频"，不会白屏或报错