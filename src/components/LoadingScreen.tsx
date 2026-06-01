"use client";
import { useEffect, useState } from "react";

const INSIGHTS = [
  "副業で成果が出ない一番の理由は「優先順位が決まっていないこと」",
  "今すぐやるべき課題は、実は1〜2つだけのことが多い",
  "疲れた状態での判断は感情に引っ張られやすい。だからAIに任せる",
  "副業の停滞パターンは大きく4つに分類できる",
  "「全部大事」と思っている間は、何も大事にできない",
];

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [insightIdx, setInsightIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => (p < 85 ? p + 3 : p));
    }, 100);
    const insightTimer = setInterval(() => {
      setInsightIdx((i) => (i + 1) % INSIGHTS.length);
    }, 2500);
    return () => {
      clearInterval(timer);
      clearInterval(insightTimer);
    };
  }, []);

  return (
    <div className="px-4 pt-16 flex flex-col items-center animate-fade-slide-up">
      <div className="flex gap-2 mb-6">
        <span className="w-3 h-3 rounded-full dot-1" style={{ backgroundColor: "var(--color-primary)" }} />
        <span className="w-3 h-3 rounded-full dot-2" style={{ backgroundColor: "var(--color-primary)" }} />
        <span className="w-3 h-3 rounded-full dot-3" style={{ backgroundColor: "var(--color-primary)" }} />
      </div>

      <p className="text-lg font-medium mb-6" style={{ color: "var(--color-text-primary)" }}>
        AIが課題を分析しています…
      </p>

      <div className="w-full mb-2">
        <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: "var(--color-primary-bg)" }}>
          <div
            className="h-1.5 rounded-full transition-all duration-200"
            style={{ width: `${progress}%`, backgroundColor: "var(--color-primary)" }}
          />
        </div>
      </div>
      <p className="text-xs mb-8" style={{ color: "var(--color-text-muted)" }}>
        通常5〜10秒で完了します
      </p>

      <div
        className="w-full rounded-xl p-4 text-sm leading-relaxed"
        style={{ backgroundColor: "#F1F5F9", color: "var(--color-text-muted)" }}
      >
        &quot;{INSIGHTS[insightIdx]}&quot;
      </div>
    </div>
  );
}
