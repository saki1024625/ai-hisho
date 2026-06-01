"use client";
import { useState } from "react";
import InputScreen from "@/components/InputScreen";
import LoadingScreen from "@/components/LoadingScreen";
import ResultScreen from "@/components/ResultScreen";
import EmailScreen from "@/components/EmailScreen";

export type Stage = "input" | "loading" | "result1" | "email" | "result2";

export type DiagnosisResult = {
  patternName: string;
  patternDesc: string;
  causes: { title: string; body: string }[];
  priorityCategories: string[];
  tasks: { rank: number; title: string; action: string; duration: string; timing: string }[];
  reasoning: string;
};

export default function Home() {
  const [stage, setStage] = useState<Stage>("input");
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const handleAnalyze = async (text: string) => {
    setStage("loading");
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      setResult(data);
      setStage("result1");
    } catch {
      setStage("input");
      alert("エラーが発生しました。もう一度お試しください。");
    }
  };

  const handleEmailSubmit = async (emailAddr: string) => {
    try {
      await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailAddr, result }),
      });
    } catch {
      // エラーでも続行
    }
    setStage("result2");
  };

  return (
    <main className="max-w-[430px] mx-auto min-h-screen pb-8">
      <header className="h-12 flex items-center px-4 bg-white border-b sticky top-0 z-10" style={{ borderColor: "var(--color-border)" }}>
        <span className="font-bold text-base" style={{ color: "var(--color-primary)" }}>AI副業秘書</span>
      </header>

      {stage === "input" && <InputScreen onAnalyze={handleAnalyze} />}
      {stage === "loading" && <LoadingScreen />}
      {stage === "result1" && result && (
        <ResultScreen
          result={result}
          stage="result1"
          onRequestEmail={() => setStage("email")}
          onBack={() => setStage("input")}
        />
      )}
      {stage === "email" && result && (
        <EmailScreen
          onSubmit={handleEmailSubmit}
          onSkip={() => setStage("result1")}
        />
      )}
      {stage === "result2" && result && (
        <ResultScreen
          result={result}
          stage="result2"
          onRequestEmail={() => {}}
          onBack={() => setStage("input")}
        />
      )}
    </main>
  );
}
