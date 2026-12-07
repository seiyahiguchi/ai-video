"""動画・音声を文字起こしし、言葉ごとの時間つきで JSON に書き出す。

使い方:
  python3 transcribe.py <動画や音声のファイル> [出力.json] [モデル名]
  モデル名の初期値は small（他に medium, large-v3 など。大きいほど正確で遅い）
"""
import json
import sys
from pathlib import Path

from faster_whisper import WhisperModel


def main() -> None:
    src = Path(sys.argv[1])
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else src.with_suffix(".json")
    model_name = sys.argv[3] if len(sys.argv) > 3 else "small"

    model = WhisperModel(model_name, device="cpu", compute_type="int8")
    segments, info = model.transcribe(
        str(src), language="ja", word_timestamps=True, vad_filter=False
    )

    result = []
    for s in segments:
        result.append(
            {
                "start": round(s.start, 2),
                "end": round(s.end, 2),
                "text": s.text,
                "avg_logprob": round(s.avg_logprob, 3),  # 低いほど聞き取りに自信がない
                "words": [
                    {
                        "start": round(w.start, 2),
                        "end": round(w.end, 2),
                        "word": w.word,
                        "probability": round(w.probability, 3),
                    }
                    for w in (s.words or [])
                ],
            }
        )
        print(f"[{s.start:7.2f} - {s.end:7.2f}] {s.text}")

    out.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"保存しました: {out}")


if __name__ == "__main__":
    main()
