import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { createClient } from "@supabase/supabase-js";
import https from "https";

// const groq = new Groq({ apiKey: process.env.GROQ_API });
// const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
  maxRetries: 3,
  httpAgent: new https.Agent({ keepAlive: false }),
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const { subject, topics, examDate } = await req.json();

    if (!subject || !topics || !examDate) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const prompt = `Create a detailed, day-by-day study schedule for a student.
Subject: ${subject}
Topics to cover: ${topics}
Exam date: ${examDate}
Today's date: ${new Date().toISOString().split("T")[0]}

Break the time remaining into a clear daily plan. For each day, list which topics to study and suggested focus areas. Keep it concise and well-organized using markdown-style lists.`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
    });

    const schedule = completion.choices[0]?.message?.content ?? "";

    const { data, error } = await supabase
      .from("plans")
      .insert([
        {
          subject,
          topics,
          exam_date: examDate,
          schedule,
        },
      ])
      .select();

    if (error) {
      console.error(error);
      return NextResponse.json(
        { error: "Failed to save plan" },
        { status: 500 }
      );
    }

    return NextResponse.json({ plan: data[0] }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
