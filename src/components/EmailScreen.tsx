"use client";
import { useState } from "react";

export default function EmailScreen({
  onSubmit,
  onSkip,
}: {
  onSubmit: (email: string) => void;
  onSkip: () => void;
}) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email.includes("@")) return;
    setLoading(true);
    await onSubmit(email);
    setLoading(false);
  };

  return (
    <div className="px-4 pt-8 animate-fade-slide-up">
      <h2 className="text-xl font-bold mb-2" style={{ color: "var(--color-text-primary)" }}>
        診断結果を保存して、
      </h2>
      <h2 className="text-xl font-bold mb-6" style={{ color: "var(--color-text-primary)" }}>
        週1回の改善ヒントを受け取る
      </h2>

      <div className="space-y-2 mb-6">
        {["今週取り組むべきことが届く", "無料・解除はいつでもOK", "スパム送信は一切しません"].map((item) => (
          <div key={item} className="flex items-center gap-2 text-sm" style={{ color: "var(--color-text-body)" }}>
            <span style={{ color: "var(--color-task-now)" }}>✓</span>
            {item}
          </div>
        ))}
      </div>

      <input
        type="email"
        placeholder="メールアドレスを入力"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full h-12 rounded-xl border px-4 text-sm mb-4 focus:outline-none focus:ring-2 bg-white"
        style={{ borderColor: "var(--color-border)" }}
      />

      <button
        onClick={handleSubmit}
        disabled={!email.includes("@") || loading}
        className="w-full h-13 rounded-xl font-bold text-white text-base mb-4"
        style={{
          backgroundColor: email.includes("@") ? "var(--color-primary)" : "var(--color-border)",
          height: "52px",
        }}
      >
        {loading ? "送信中…" : "無料で結果を受け取る →"}
      </button>

      <button
        onClick={onSkip}
        className="w-full text-center text-sm underline"
        style={{ color: "var(--color-text-muted)" }}
      >
        今すぐは不要 → 結果画面に戻る
      </button>

      <div className="mt-6 rounded-xl p-4 text-xs text-center" style={{ backgroundColor: "#F8FAFC", color: "var(--color-text-muted)" }}>
        🔒 入力内容はツールのご案内以外には使用しません
      </div>
    </div>
  );
}
