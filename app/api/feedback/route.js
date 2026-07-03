import { NextResponse } from "next/server";

const rateLimitMap = new Map();
const rld = 3 * 60 * 1000; // Rate Limit

export async function POST(req) {
  try {
    const { feedback } = await req.json();

    const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "127.0.0.1";
    const now = Date.now();

    if (rateLimitMap.has(ip)) {
      const lastRequestTime = rateLimitMap.get(ip);
      if (now - lastRequestTime < rld) {
        const remainingMinutes = Math.ceil((rld - (now - lastRequestTime)) / 60000);
        return NextResponse.json(
          { error: `Please wait ${remainingMinutes} minute(s) before sending another feedback.` },
          { status: 429 }
        );
      }
    }

    if (!feedback || typeof feedback !== "string" || !feedback.trim()) {
      return NextResponse.json({ error: "Feedback is required" }, { status: 400 });
    }

    const feedbackWebhook = process.env.FEEDBACK_WEBHOOK_URL;
    if (!feedbackWebhook) {
      return NextResponse.json({ error: "Feedback service is not configured yet." }, { status: 500 });
    }

    const response = await fetch(feedbackWebhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        embeds: [
          {
            title: "Feedback received / Bug Report",
            description: feedback,
            color: 3447003,
            timestamp: new Date().toISOString(),
            footer: {
              text: "RST - Feedback / Bug Report System"
            }
          }
        ]
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to send webhook");
    }

    rateLimitMap.set(ip, now);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Feedback / Bug Report webhook error:", error);
    return NextResponse.json({ error: "Failed to send feedback" }, { status: 500 });
  }
}
