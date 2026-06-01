import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  if (!email) return NextResponse.json({ error: "メールアドレスが必要です" }, { status: 400 });

  // Resend APIキーが設定されている場合のみメール送信
  if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== "your_resend_api_key_here") {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "AI副業秘書 <noreply@yourdomain.com>",
        to: email,
        subject: "【登録完了】あなたの副業、今日から整理されていきます",
        html: `
          <div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:600px;margin:0 auto;">
            <div style="background:linear-gradient(135deg,#1E3A8A 0%,#2563EB 60%,#3B82F6 100%);padding:40px 48px;">
              <p style="color:#FFFFFF;font-size:26px;font-weight:700;margin:0 0 8px;">登録完了</p>
              <p style="color:#BFDBFE;font-size:14px;margin:0;">AI副業秘書があなたの副業をサポートします</p>
            </div>
            <div style="padding:32px 48px;background:#ffffff;">
              <p>副業に向き合っている。そのこと自体、すでに大事な一歩です。</p>
              <p>いま実際に副業を動かしている方も、「そろそろ始めたい」と考えている方も、このツールを使って「今夜やること」を明確にしてください。</p>
              <h3 style="color:#1E293B;">使い方（3ステップ）</h3>
              <p><strong>STEP1</strong>：気になっていることをそのまま入力</p>
              <p><strong>STEP2</strong>：AIが3つに分類（今すぐ・明確・ぼんやり）</p>
              <p><strong>STEP3</strong>：推奨アクションと期間を受け取る</p>
              <p style="font-size:12px;color:#64748B;">入力内容は処理後に即時削除されます。第三者への提供や学習への利用は一切ありません。</p>
            </div>
          </div>
        `,
      });
    } catch (e) {
      console.error("メール送信エラー:", e);
    }
  }

  return NextResponse.json({ success: true });
}
