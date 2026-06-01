"use client";
import { DiagnosisResult, Stage } from "@/app/page";

const CATEGORY_STYLES: Record<string, { bg: string; border: string; label: string }> = {
  "今すぐやること": { bg: "var(--color-task-now-bg)", border: "var(--color-task-now)", label: "🟢" },
  "明確な課題":     { bg: "var(--color-task-clear-bg)", border: "var(--color-task-clear)", label: "🟡" },
  "ぼんやり課題":   { bg: "var(--color-task-vague-bg)", border: "var(--color-task-vague)", label: "🟣" },
};

const RANK_STYLES = [
  { bg: "var(--color-task-now-bg)", border: "var(--color-task-now)", label: "#1 最優先" },
  { bg: "var(--color-task-clear-bg)", border: "var(--color-task-clear)", label: "#2 重要" },
  { bg: "var(--color-task-vague-bg)", border: "var(--color-task-vague)", label: "#3 推奨" },
];

export default function ResultScreen({
  result,
  stage,
  onRequestEmail,
  onBack,
}: {
  result: DiagnosisResult;
  stage: Stage;
  onRequestEmail: () => void;
  onBack: () => void;
}) {
  const shareText = `副業の停滞パターン診断をしました！\n私のパターン：「${result.patternName}」\n\nAI副業秘書で無料診断できます👇`;

  return (
    <div className="px-4 pt-6 animate-fade-slide-up space-y-4">
      {/* ステージ1共通: パターン名 */}
      <div className="bg-white rounded-xl p-5 shadow-sm" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
        <span
          className="text-xs font-bold px-2 py-1 rounded"
          style={{ backgroundColor: "var(--color-primary-bg)", color: "var(--color-primary)" }}
        >
          あなたの停滞パターン
        </span>
        <h2 className="text-2xl font-bold mt-3 mb-2" style={{ color: "var(--color-text-primary)" }}>
          「{result.patternName}」
        </h2>
        <div className="w-10 h-0.5 mb-3" style={{ backgroundColor: "var(--color-primary)" }} />
        <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-body)" }}>
          {result.patternDesc}
        </p>
      </div>

      {/* 停滞の3つの原因（ステージ1ではロック） */}
      <div className="relative rounded-xl overflow-hidden" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
        <div className={stage === "result1" ? "locked-content bg-white p-5" : "bg-white p-5"}>
          <h3 className="text-base font-bold mb-4 pl-3" style={{ color: "var(--color-text-primary)", borderLeft: "3px solid var(--color-primary)" }}>
            停滞の3つの原因
          </h3>
          <div className="space-y-3">
            {(result.causes ?? []).map((cause, i) => (
              <div key={i} className="rounded-xl p-4" style={{ backgroundColor: "#F8FAFC", border: "1px solid var(--color-border)" }}>
                <p className="text-xs font-bold mb-1" style={{ color: "var(--color-text-muted)" }}>0{i + 1}</p>
                <p className="text-sm font-bold mb-1" style={{ color: "var(--color-text-primary)" }}>{cause.title}</p>
                <p className="text-xs leading-relaxed" style={{ color: "var(--color-text-body)" }}>{cause.body}</p>
              </div>
            ))}
          </div>
        </div>
        {stage === "result1" && (
          <div className="lock-overlay">
            <span className="text-2xl animate-pulse-lock">🔒</span>
            <p className="text-sm font-medium" style={{ color: "var(--color-text-primary)" }}>メール登録で全文を見る</p>
          </div>
        )}
      </div>

      {/* 今週の優先課題カテゴリ（ステージ1ではロック） */}
      <div className="relative rounded-xl overflow-hidden" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
        <div className={stage === "result1" ? "locked-content bg-white p-5" : "bg-white p-5"}>
          <h3 className="text-base font-bold mb-4 pl-3" style={{ color: "var(--color-text-primary)", borderLeft: "3px solid var(--color-primary)" }}>
            今週の優先課題カテゴリ
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {(result.priorityCategories ?? []).map((cat, i) => {
              const style = CATEGORY_STYLES[cat] || CATEGORY_STYLES["ぼんやり課題"];
              return (
                <div key={i} className="rounded-xl p-3 text-sm font-bold"
                  style={{ backgroundColor: style.bg, borderLeft: `4px solid ${style.border}` }}>
                  {style.label} {cat}
                </div>
              );
            })}
          </div>
        </div>
        {stage === "result1" && (
          <div className="lock-overlay">
            <span className="text-2xl animate-pulse-lock">🔒</span>
            <p className="text-sm font-medium" style={{ color: "var(--color-text-primary)" }}>メール登録で確認できます</p>
          </div>
        )}
      </div>

      {/* 具体的タスク（ステージ2以降のみ表示） */}
      {stage === "result2" && (
        <div className="bg-white rounded-xl p-5" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <h3 className="text-base font-bold mb-4 pl-3" style={{ color: "var(--color-text-primary)", borderLeft: "3px solid var(--color-primary)" }}>
            今週の具体的タスク Top3
          </h3>
          <div className="space-y-3">
            {(result.tasks ?? []).map((task, i) => {
              const s = RANK_STYLES[i] || RANK_STYLES[2];
              return (
                <div key={i} className="rounded-xl p-4"
                  style={{ backgroundColor: s.bg, borderLeft: `4px solid ${s.border}` }}>
                  <p className="text-xs font-bold mb-1" style={{ color: s.border }}>{s.label}</p>
                  <p className="text-sm font-bold mb-2" style={{ color: "var(--color-text-primary)" }}>{task.title}</p>
                  <p className="text-xs mb-2" style={{ color: "var(--color-text-body)" }}>{task.action}</p>
                  <div className="flex gap-3 text-xs" style={{ color: "var(--color-text-muted)" }}>
                    <span>⏱ {task.duration}</span>
                    <span>📅 {task.timing}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* AI判断根拠（ステージ2以降） */}
      {stage === "result2" && (
        <div className="bg-white rounded-xl p-5" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <h3 className="text-base font-bold mb-3 pl-3" style={{ color: "var(--color-text-primary)", borderLeft: "3px solid var(--color-task-vague)" }}>
            AIの判断根拠
          </h3>
          <p className="text-sm leading-relaxed rounded-xl p-4"
            style={{ backgroundColor: "#F8FAFC", color: "var(--color-text-body)", border: "1px solid var(--color-border)" }}>
            {result.reasoning}
          </p>
        </div>
      )}

      {/* CTA */}
      {stage === "result1" && (
        <div className="rounded-xl p-5"
          style={{ background: "linear-gradient(135deg, var(--color-primary-bg) 0%, var(--color-task-now-bg) 100%)", border: "1px solid #BFDBFE" }}>
          <p className="text-base font-bold text-center mb-1" style={{ color: "var(--color-text-primary)" }}>
            停滞原因と今週やること、確認しませんか？
          </p>
          <p className="text-xs text-center mb-4" style={{ color: "var(--color-text-muted)" }}>
            メール登録で詳細が全て見られます（無料）
          </p>
          <button
            onClick={onRequestEmail}
            className="w-full h-13 rounded-xl font-bold text-white text-base"
            style={{ backgroundColor: "var(--color-primary)", height: "52px" }}
          >
            無料で続きを見る →
          </button>
        </div>
      )}

      {/* シェアボタン */}
      <div className="flex gap-3">
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-10 flex items-center justify-center rounded-xl text-white text-sm font-medium"
          style={{ backgroundColor: "#000000" }}
        >
          X でシェア
        </a>
        <button
          onClick={onBack}
          className="flex-1 h-10 flex items-center justify-center rounded-xl text-sm font-medium"
          style={{ backgroundColor: "var(--color-border)", color: "var(--color-text-body)" }}
        >
          もう一度診断
        </button>
      </div>
    </div>
  );
}
