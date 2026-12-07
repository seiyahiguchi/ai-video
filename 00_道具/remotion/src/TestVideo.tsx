import {
  AbsoluteFill,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { useEffect, useState } from "react";

// 日本語フォント（IPAゴシック）を読み込む
const FONT_FAMILY = "IPAGothic";

const useJapaneseFont = () => {
  const [handle] = useState(() => delayRender("日本語フォント読み込み中"));
  useEffect(() => {
    const font = new FontFace(
      FONT_FAMILY,
      `url(${staticFile("fonts/ipag.ttf")}) format("truetype")`
    );
    font
      .load()
      .then(() => {
        document.fonts.add(font);
        continueRender(handle);
      })
      .catch((err) => {
        console.error(err);
        continueRender(handle);
      });
  }, [handle]);
};

export const TestVideo: React.FC = () => {
  useJapaneseFont();
  const frame = useCurrentFrame();

  // 0〜2秒（0〜60フレーム）かけて、ゆっくり文字が現れる
  const opacity = interpolate(frame, [0, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // 少し下からふわっと浮かび上がる
  const translateY = interpolate(frame, [0, 60], [45, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          color: "white",
          fontFamily: `${FONT_FAMILY}, sans-serif`,
          fontSize: 96,
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        AI動画制作テスト
      </div>
    </AbsoluteFill>
  );
};
