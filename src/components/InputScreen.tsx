"use client";
import { useState } from "react";

const SUGGESTIONS = ["SNS集客", "時間管理", "収益化", "副業選び", "継続できない", "単価交渉"];

const SAMPLE_TEXTS: Record<string, string> = {
  "SNS集客": "SNSを毎日投稿しているのにフォロワーが増えない。何をすれば集客できるのかわからない。",
  "時間管理": "本業が忙しくて副業の時間が取れない。帰宅後は疲れていて何も手がつかない。",
  "収益化": "ブログを3ヶ月続けているが収益がゼロ。何を変えればいいかわからない。",
  "副業選び": "副業を始めたいが何が自分に向いているかわからない。スキルがないと思っている。",
  "継続できない": "副業を始めるたびに3週間ほどで挫折してしまう。モチベーションが続かない。",
  "単価交渉": "クライアントに単価を上げたいが言い出せない。このままでは時給が低すぎる。",
};

export default function InputScreen({ onAnalyze }: { onAnalyze: (text: string) => void }) {
  const [text, setText] = useState("");
  const MAX = 500;

  const handleSuggestion = (tag: string) => {
    setText(SAMPLE_TEXTS[tag] || "");
  };

  return (
    <div className="px-4 pt-8 animate-fade-slide-up">
      <h1 className="text-xl font-bold mb-1" style={{ color: "var(--color-text-primary)" }}>
        あなたの副業の悩み、
      </h1>
      <h1 className="text-xl font-bold mb-6" style={{ color: "var(--color-text-primary)" }}>
        そのまま入力してください。
      </h1>

      <div className="relative">
        <textarea
          className="w-full rounded-xl border p-4 text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 bg-white"
          style={{
            borderColor: "var(--color-border)",
            color: "var(--color-text-body)",
            minHeight: "180px",
          }}
          placeholder="例）SNS発信を続けているのになかなかフォロワーが増えない。何から手をつければいいか分からない…"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, MAX))}
          maxLength={MAX}
        />
        <span className="absolute bottom-3 right-3 text-xs" style={{ color: "var(--color-text-muted)" }}>
          残り{MAX - text.length}文字
        </span>
      </div>

      <div className="mt-4 mb-6">
        <p className="text-xs text-center mb-3" style={{ color: "var(--color-text-muted)" }}>
          ── または選んでください ──
        </p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((tag) => (
            <button
              key={tag}
              onClick={() => handleSuggestion(tag)}
              className="text-xs px-3 py-1.5 rounded-full font-medium transition-colors"
              style={{
                backgroundColor: "var(--color-primary-bg)",
                color: "var(--color-primary)",
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => text.trim() && onAnalyze(text)}
        disabled={!text.trim()}
        className="w-full h-13 rounded-xl font-bold text-white text-base transition-all flex items-center justify-center gap-2"
        style={{
          backgroundColor: text.trim() ? "var(--color-primary)" : "var(--color-border)",
          cursor: text.trim() ? "pointer" : "not-allowed",
          height: "52px",
        }}
      >
        AIに分析してもらう →
      </button>

      <p className="text-center text-xs mt-3 flex items-center justify-center gap-1" style={{ color: "var(--color-text-muted)" }}>
        🔒 入力内容は分析後に保存されません
      </p>
    </div>
  );
}
