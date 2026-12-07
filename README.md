# ai-video

Remotion を使った AI 動画制作環境です。

## できあがった動画

- `out/test.mp4` … テスト動画（黒背景・白文字「AI動画制作テスト」が2秒かけてゆっくり現れる／5秒／720×1280px）

## フォルダ構成

| 場所 | 内容 |
| --- | --- |
| `src/Root.tsx` | 動画のサイズ・長さ・fps の設定 |
| `src/TestVideo.tsx` | 動画の中身（背景・文字・演出） |
| `public/fonts/ipag.ttf` | 日本語フォント（IPAゴシック、IPAフォントライセンスv1.0） |
| `remotion.config.ts` | 書き出しの設定 |
| `out/` | 書き出した動画 |

## コマンド

```bash
npm install        # 初回のみ：必要な部品をインストール
npm run render     # out/test.mp4 を書き出す
npm run studio     # プレビュー画面を開く（パソコン向け）
```

## 文字や長さを変えたいとき

- 文字：`src/TestVideo.tsx` の「AI動画制作テスト」を書き換える
- 長さ：`src/Root.tsx` の `durationInFrames`（30 = 1秒）
- サイズ：`src/Root.tsx` の `width` / `height`

## ライセンスについて

Remotion は個人・小規模チーム（従業員3名以下）なら無料で使えます。
それ以上の規模の会社で使う場合は有料ライセンスが必要です（https://www.remotion.dev/license）。
