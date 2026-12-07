# AI作業部屋（リール制作の入口）

## この作業部屋について
- これは GitHub の非公開の箱。iPad の Safari から Claude Code で使っている
- 使う人はプログラミング未経験。操作が必要なときだけ、初心者にも分かる日本語で1つずつ説明する
- 追加の有料契約や、一般公開はしない

## フォルダ
- 00_道具/ … 書き出しの仕組み（Remotion）など。全部で共通
- <アカウント名>/ … アカウントごと。CLAUDE.md・01_素材・02_お手本・03_ナレッジ・04_作業部屋・05_完成動画
- 空のフォルダは GitHub に残らないので、中に .gitkeep を置く

## 道具
- 作業を始める前に、ffmpeg・Remotion・日本語フォント・文字起こしの道具が使えるか確かめる。なければ入れる
- 文字起こしは、言葉ごとの時間も出せる方法を使う
- 道具の入れ方や使い方が決まったら、この欄に書き足す

### 決まった道具（2026-12-07）
- クラウド環境「ai-video」で作業する。準備の手順（setup script）で下の2つが自動で入る
  - `pip install --break-system-packages -q "faster-whisper==1.2.1" "av<16"`
  - `cd 00_道具/remotion && npm ci`
  - av は 16 以上だと faster-whisper 1.2.1 でエラーになるので 16 未満にする
- 作業の前の確認（4つとも答えが出ればOK。出なければ上の2行を実行して入れ直す）
  - ffmpeg：`ffmpeg -version`
  - Remotion：`cd 00_道具/remotion && npx remotion versions`
  - 日本語フォント：`fc-list :lang=ja`（IPAゴシックが出る）
  - 文字起こし：`python3 -c "import faster_whisper"`
- リールの基本サイズは 1080×1920・30fps。テスト動画 `00_道具/remotion/out/test.mp4` もこのサイズ（2026-12-07 作成）
  - 作り方の見本：`00_道具/remotion/src/Root.tsx`（サイズ・長さ）と `src/TestVideo.tsx`（背景・文字・ゆっくり現れる動き）
  - 書き出し：`cd 00_道具/remotion && npm run render`
  - 1080×1920 では文字の大きさ 96px 前後が見やすい（720×1280 の 64px と同じ見た目）
- 旧メモ・確認コマンド：`ffmpeg -version` / `cd 00_道具/remotion && npx remotion --version` / `fc-list :lang=ja` / `python3 -c "import faster_whisper"`
- ffmpeg … 最初から入っている（/usr/bin/ffmpeg）
- Remotion … `00_道具/remotion/`（v4.0.548）
  - 書き出し：`cd 00_道具/remotion && npx remotion render <コンポジション名> <出力先.mp4> --codec=h264`
  - 最初の10秒だけ：`--frames=0-299`（30fps のとき）
  - ブラウザはネットで取れないので、環境にある `/opt/pw-browsers/chromium_headless_shell-1243/...` を `remotion.config.ts` で使っている
- 日本語フォント … `00_道具/remotion/public/fonts/ipag.ttf`（IPAゴシック）。`staticFile("fonts/ipag.ttf")` で読み込む。お手本に合わせて他の無料フォントを足してよい
- 文字起こし … faster-whisper（言葉ごとの時間つき）
  - `python3 00_道具/文字起こし/transcribe.py <動画> <出力.json> [small|medium|large-v3]`
  - 初期は small。精度が足りなければ medium / large-v3（遅い）
  - モデルは Hugging Face から取る。環境「ai-video」で huggingface.co・us.aws.cdn.hf.co などを許可済み
  - 出力の `avg_logprob`・`probability` が低い所は「聞き取れない所」として報告に入れる

## アカウントのフォルダを作るとき（「フォルダを作って」と言われたら）
1. どのアカウントかを決める。分からなければ聞く
2. <アカウント名>/ がなければ作り、中にこの形で作る
   - CLAUDE.md … 渡された内容で作る。なければ基本情報を聞いて作る
   - 01_素材/ … 空
   - 02_お手本/ルール.md … 「# ルール.md」と「真似したいリールから決めた見た目の数値（色・文字の大きさ・位置・動き）を書く。」
   - 03_ナレッジ/FBルールブック.md … 「# FBルールブック」と「修正をお願いしたら、ここに「日付 内容」で1行ずつ足していく。」
   - 03_ナレッジ/カットの基準.md … 「# カットの基準」と「消す：言い直し、言いよどみ、長い無音。残す：語尾は切らない。文と文の間は少しだけ残す。」
   - 04_作業部屋/ … 空
   - 05_完成動画/ … 空

## 作るとき
1. どのアカウントかを決める。分からなければ作る前に聞く
2. 素材は GitHub にアップロードされる。作る前に、箱の最新の中身を読み込む
3. そのアカウントの CLAUDE.md、02_お手本/ルール.md、03_ナレッジ の2つを読み、そのとおりに作る
4. ルールがぶつかったら FBルールブック を優先する
5. まず最初の10秒だけ書き出して見せる。OKが出たら全部を書き出す
6. 完成品は 05_完成動画 に「日付_タイトル.mp4」で置き、ダウンロード用のリンクを出す
7. 外した発言・聞き取れない所など、迷った所は報告で一覧にする

## 直してと言われたら
- 直しは、秒数つきでチャットに書いてもらう（画面のスクショがつくこともある）
- 直したあと、そのアカウントの 03_ナレッジ/FBルールブック.md に「日付 内容」で1行足す

## 保存
- 作業の終わりに、変更をすべて GitHub に保存する
- ルール（CLAUDE.md・ルール.md・FBルールブック.md・カットの基準.md）を変えたら、次の会話でも読めるように main にも入れる。自分でできないときは、main に入れる手順を初心者向けに説明する
- 04_作業部屋 の途中のファイルは保存しない（.gitignore で除外済み。.gitkeep だけ残る）
