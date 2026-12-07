import { Composition } from "remotion";
import { TestVideo } from "./TestVideo";

// 動画の設定（サイズ・長さ・フレームレート）
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TestVideo"
      component={TestVideo}
      durationInFrames={150} // 30fps × 5秒 = 150フレーム
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
