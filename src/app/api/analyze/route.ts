import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  console.log("API KEY exists:", !!apiKey, "length:", apiKey?.length, "prefix:", apiKey?.slice(0, 15));
  const client = new Anthropic({ apiKey });
  const { text } = await req.json();
  if (!text || text.trim().length === 0) {
    return NextResponse.json({ error: "テキストが空です" }, { status: 400 });
  }

  const prompt = `副業コンサルタントとして、以下の副業の悩みを分析してください。

【悩み・課題】
${text}

必ずJSON形式のみで回答してください（前後に説明文を入れないこと）:

{
  "patternName": "先延ばし型",
  "patternDesc": "やるべきことはわかっているのに行動が止まっているタイプ",
  "causes": [
    {"title": "完璧主義による着手遅延", "body": "完璧な状態を求めすぎて、最初の一歩が踏み出せていない"},
    {"title": "優先順位の不明確さ", "body": "何から手をつければいいかが整理できていない状態"},
    {"title": "疲労による判断力低下", "body": "本業の疲れが副業の意思決定に影響している"}
  ],
  "priorityCategories": ["今すぐやること", "明確な課題"],
  "tasks": [
    {"rank": 1, "title": "今夜30分だけ着手する", "action": "完璧を求めず、まず30分だけ作業を開始する", "duration": "30分", "timing": "今夜中"},
    {"rank": 2, "title": "タスクリストを紙に書く", "action": "頭の中の課題を全て紙に書き出して可視化する", "duration": "15分", "timing": "今週中"},
    {"rank": 3, "title": "週5時間の時間確保", "action": "カレンダーに副業時間をブロックして先に確保する", "duration": "10分", "timing": "今週中"}
  ],
  "reasoning": "入力内容から完璧主義と優先順位の不明確さが主な停滞要因と判断。まず小さな行動から始めることで心理的ハードルを下げることが最優先です。"
}

上記はサンプルです。実際の悩みに合わせて内容を変えてJSON形式のみで返してください。`;

  try {
    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });

    const content = message.content[0];
    if (content.type !== "text") throw new Error("Invalid response");

    const jsonText = content.text.replace(/```json\n?|\n?```/g, "").trim();
    console.log("Claude raw response:", content.text.slice(0, 300));

    const parsed = JSON.parse(jsonText);
    console.log("Parsed result:", JSON.stringify(parsed).slice(0, 300));

    // 必須フィールドのデフォルト値を保証（空文字も補完）
    const result = {
      patternName: parsed.patternName || "分析完了",
      patternDesc: parsed.patternDesc || "あなたの課題を分析しました",
      causes: Array.isArray(parsed.causes) && parsed.causes.length > 0 ? parsed.causes : [
        { title: "分析中", body: "詳細を確認してください" }
      ],
      priorityCategories: Array.isArray(parsed.priorityCategories) && parsed.priorityCategories.length > 0
        ? parsed.priorityCategories
        : ["今すぐやること"],
      tasks: Array.isArray(parsed.tasks) && parsed.tasks.length > 0 ? parsed.tasks : [],
      reasoning: parsed.reasoning || "入力内容をもとに分析しました",
    };
    return NextResponse.json(result);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "分析に失敗しました" }, { status: 500 });
  }
}
