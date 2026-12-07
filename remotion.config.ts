import { Config } from "@remotion/cli/config";
import { existsSync } from "fs";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

// クラウド環境に用意済みのブラウザがあればそれを使う（ダウンロード不要にするため）
const preinstalledBrowser =
  "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
if (existsSync(preinstalledBrowser)) {
  Config.setBrowserExecutable(preinstalledBrowser);
}
