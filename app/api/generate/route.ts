import { NextResponse } from 'next/server';
import { generateStudyPlan } from '@/lib/groq';
import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { daysUntil } from '@/lib/date';
import { describeError } from '@/lib/errors';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const subject = (body.subject ?? '').toString().trim();
    const topics = (body.topics ?? '').toString().trim();
    const examDate = (body.examDate ?? '').toString().trim();

    if (!subject || !topics || !examDate) {
      return NextResponse.json(
        { error: 'Subject, topics, and exam date are all required.' },
        { status: 400 }
      );
    }

    const remaining = daysUntil(examDate);
    if (remaining < 0) {
      return NextResponse.json(
        { error: 'Pick an exam date that has not happened yet.' },
        { status: 400 }
      );
    }

    const { days, tips } = await generateStudyPlan({
      subject,
      topics,
      examDate,
      daysUntilExam: Math.max(remaining, 1),
    });

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('endex_plans')
      .insert({ subject, topics, exam_date: examDate, plan: { days, tips } })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: `The plan was generated but could not be saved: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({ plan: data }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: describeError(err) }, { status: 500 });
  }
}
