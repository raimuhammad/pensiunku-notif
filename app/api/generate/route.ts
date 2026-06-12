import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      mode,
      brief,
      tone,
      lang,
      audience,
      length,
      cta,
      emoji,
      variations,
      platform,
      hashtag,
      pushPurpose,
      pushToken,
    } = body;

    if (!brief || !brief.trim()) {
      return NextResponse.json({ error: 'Brief tidak boleh kosong.' }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'ANTHROPIC_API_KEY belum diatur di environment variables.' },
        { status: 500 }
      );
    }

    const anthropic = new Anthropic({ apiKey });

    let instruction = '';

    if (mode === 'ig') {
      instruction = `Buatkan ${variations} variasi caption untuk ${platform} berdasarkan brief berikut:
"${brief}"

Ketentuan:
- Tone bahasa: ${tone}
- Bahasa: ${lang}
- Target audiens: ${audience}
- Panjang teks: ${length}
- CTA: ${cta}
- Penggunaan emoji: ${emoji}
- Hashtag: ${hashtag}

Output dalam format JSON array of strings, contoh: ["caption 1", "caption 2", "caption 3"]. Hanya kembalikan JSON, tanpa teks lain, tanpa markdown code block.`;
    } else {
      instruction = `Buatkan ${variations} variasi push notification untuk aplikasi PensiunKu berdasarkan brief berikut:
"${brief}"

Ketentuan:
- Tone bahasa: ${tone}
- Bahasa: ${lang}
- Target audiens: ${audience}
- Panjang teks: ${length}
- CTA: ${cta}
- Penggunaan emoji: ${emoji}
- Tujuan notifikasi: ${pushPurpose}
- Personalisasi token: ${pushToken}
- Title maksimal sekitar 40 karakter, body maksimal sekitar 150 karakter (limit iOS/Android push notification)

Output dalam format JSON array of objects dengan field "title" dan "body", contoh: [{"title": "...", "body": "..."}]. Hanya kembalikan JSON, tanpa teks lain, tanpa markdown code block.`;
    }

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      messages: [{ role: 'user', content: instruction }],
    });

    const textBlock = response.content.find((block) => block.type === 'text');
    const rawText = textBlock && 'text' in textBlock ? textBlock.text : '';

    const cleaned = rawText.replace(/```json|```/g, '').trim();

    let results;
    try {
      results = JSON.parse(cleaned);
    } catch {
      return NextResponse.json(
        { error: 'Gagal memproses respons AI. Coba generate ulang.', raw: rawText },
        { status: 500 }
      );
    }

    return NextResponse.json({ results });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Terjadi kesalahan tak terduga.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
