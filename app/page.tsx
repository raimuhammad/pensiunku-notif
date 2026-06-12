'use client';

import { useState } from 'react';

type Mode = 'ig' | 'push';
type PushResult = { title: string; body: string };

export default function HomePage() {
  const [mode, setMode] = useState<Mode>('ig');
  const [brief, setBrief] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [hashtag, setHashtag] = useState('Tidak pakai hashtag');
  const [pushPurpose, setPushPurpose] = useState('Promo / penawaran');
  const [pushToken, setPushToken] = useState('{nama_user}');
  const [tone, setTone] = useState('Profesional & terpercaya');
  const [lang, setLang] = useState('Bahasa Indonesia');
  const [audience, setAudience] = useState('Calon pensiunan (50-60)');
  const [length, setLength] = useState('Short');
  const [cta, setCta] = useState('Tanpa CTA');
  const [emoji, setEmoji] = useState('Tidak ada');
  const [variations, setVariations] = useState(3);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [igResults, setIgResults] = useState<string[]>([]);
  const [pushResults, setPushResults] = useState<PushResult[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  async function handleGenerate() {
    setError('');
    setIgResults([]);
    setPushResults([]);

    if (!brief.trim()) {
      setError('Brief tidak boleh kosong.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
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
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Terjadi kesalahan.');
        return;
      }

      if (mode === 'ig') {
        setIgResults(data.results as string[]);
      } else {
        setPushResults(data.results as PushResult[]);
      }
    } catch {
      setError('Gagal terhubung ke server.');
    } finally {
      setLoading(false);
    }
  }

  function copyToClipboard(text: string, index: number) {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  }

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '2rem 1rem 4rem' }}>
      <h1 style={{ fontSize: 22, fontWeight: 500, marginBottom: 4 }}>PensiunKu content generator</h1>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 0, marginBottom: 24 }}>
        Generate caption Instagram atau push notification dari brief singkat.
      </p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button
          onClick={() => setMode('ig')}
          style={{
            flex: 1,
            fontWeight: mode === 'ig' ? 500 : 400,
            background: mode === 'ig' ? 'var(--accent-bg)' : 'var(--surface)',
            borderColor: mode === 'ig' ? 'var(--accent-border)' : 'var(--border)',
            color: mode === 'ig' ? 'var(--accent)' : 'var(--text-primary)',
          }}
        >
          Caption IG
        </button>
        <button
          onClick={() => setMode('push')}
          style={{
            flex: 1,
            fontWeight: mode === 'push' ? 500 : 400,
            background: mode === 'push' ? 'var(--accent-bg)' : 'var(--surface)',
            borderColor: mode === 'push' ? 'var(--accent-border)' : 'var(--border)',
            color: mode === 'push' ? 'var(--accent)' : 'var(--text-primary)',
          }}
        >
          Push notification
        </button>
      </div>

      <div
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem',
        }}
      >
        <label style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, display: 'block' }}>
          {mode === 'ig' ? 'Brief singkat caption' : 'Brief singkat notifikasi'}
        </label>
        <textarea
          rows={3}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder={
            mode === 'ig'
              ? 'Contoh: Promo cek kesehatan gratis untuk member baru bulan ini'
              : 'Contoh: Reminder klaim manfaat pensiun jatuh tempo akhir bulan'
          }
        />

        {mode === 'ig' ? (
          <div style={{ marginTop: 12 }}>
            <label style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, display: 'block' }}>
              Platform
            </label>
            <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
              <option>Instagram</option>
              <option>TikTok</option>
              <option>Twitter / X</option>
              <option>LinkedIn</option>
              <option>Facebook</option>
            </select>
          </div>
        ) : (
          <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, display: 'block' }}>
                Tujuan notifikasi
              </label>
              <select value={pushPurpose} onChange={(e) => setPushPurpose(e.target.value)}>
                <option>Promo / penawaran</option>
                <option>Reminder transaksi</option>
                <option>Info edukasi pensiun</option>
                <option>Update saldo / status</option>
                <option>Re-engagement (user pasif)</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, display: 'block' }}>
                Personalisasi token
              </label>
              <select value={pushToken} onChange={(e) => setPushToken(e.target.value)}>
                <option>{'{nama_user}'}</option>
                <option>{'{produk}'}</option>
                <option>{'{saldo}'}</option>
                <option>Tidak pakai token</option>
              </select>
            </div>
          </div>
        )}

        <div style={{ borderTop: '1px solid var(--border)', margin: '16px 0' }} />

        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          style={{ width: '100%', textAlign: 'left', display: 'flex', justifyContent: 'space-between' }}
        >
          <span>Advanced options</span>
          <span>{showAdvanced ? '▲' : '▼'}</span>
        </button>

        {showAdvanced && (
          <div style={{ marginTop: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, display: 'block' }}>
                  Tone bahasa
                </label>
                <select value={tone} onChange={(e) => setTone(e.target.value)}>
                  <option>Profesional & terpercaya</option>
                  <option>Hangat & ramah (untuk lansia)</option>
                  <option>Persuasif / sales</option>
                  <option>Edukatif</option>
                  <option>Urgent</option>
                  <option>Playful / fun</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, display: 'block' }}>
                  Bahasa
                </label>
                <select value={lang} onChange={(e) => setLang(e.target.value)}>
                  <option>Bahasa Indonesia</option>
                  <option>English</option>
                  <option>Mix (Indo-Inggris)</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, display: 'block' }}>
                  Target audiens
                </label>
                <select value={audience} onChange={(e) => setAudience(e.target.value)}>
                  <option>Calon pensiunan (50-60)</option>
                  <option>Pensiunan aktif</option>
                  <option>Keluarga / anak dari pensiunan</option>
                  <option>Profesional muda (perencanaan dini)</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, display: 'block' }}>
                  Panjang teks
                </label>
                <select value={length} onChange={(e) => setLength(e.target.value)}>
                  <option>Short</option>
                  <option>Medium</option>
                  <option>Long (storytelling)</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, display: 'block' }}>
                  CTA
                </label>
                <select value={cta} onChange={(e) => setCta(e.target.value)}>
                  <option>Tanpa CTA</option>
                  <option>Cek di aplikasi</option>
                  <option>Daftar sekarang</option>
                  <option>Pelajari lebih lanjut</option>
                  <option>Hubungi kami</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, display: 'block' }}>
                  Emoji
                </label>
                <select value={emoji} onChange={(e) => setEmoji(e.target.value)}>
                  <option>Tidak ada</option>
                  <option>Minimal (1-2)</option>
                  <option>Sedang (3-5)</option>
                  <option>Banyak</option>
                </select>
              </div>
            </div>

            {mode === 'ig' && (
              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, display: 'block' }}>
                  Hashtag
                </label>
                <select value={hashtag} onChange={(e) => setHashtag(e.target.value)}>
                  <option>Tidak pakai hashtag</option>
                  <option>3-5 hashtag relevan</option>
                  <option>5-10 hashtag (max reach)</option>
                </select>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <label style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Jumlah variasi</label>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={variations}
                onChange={(e) => setVariations(Number(e.target.value))}
                style={{ flex: 1 }}
              />
              <span style={{ fontSize: 13, fontWeight: 500, minWidth: 16 }}>{variations}</span>
            </div>
          </div>
        )}

        <div style={{ borderTop: '1px solid var(--border)', margin: '16px 0' }} />

        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{
            width: '100%',
            background: 'var(--accent-bg)',
            color: 'var(--accent)',
            borderColor: 'var(--accent-border)',
            fontWeight: 500,
          }}
        >
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </div>

      {error && (
        <div
          style={{
            marginTop: 16,
            padding: '12px 16px',
            background: '#fcebeb',
            color: '#791f1f',
            borderRadius: 'var(--radius-md)',
            fontSize: 14,
          }}
        >
          {error}
        </div>
      )}

      {igResults.length > 0 && (
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {igResults.map((text, i) => (
            <div
              key={i}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding: '1rem 1.25rem',
              }}
            >
              <p style={{ fontSize: 14, lineHeight: 1.7, margin: 0, whiteSpace: 'pre-wrap' }}>{text}</p>
              <button
                onClick={() => copyToClipboard(text, i)}
                style={{ marginTop: 10, fontSize: 13 }}
              >
                {copiedIndex === i ? 'Tersalin!' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      )}

      {pushResults.length > 0 && (
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {pushResults.map((item, i) => (
            <div
              key={i}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                padding: '1rem 1.25rem',
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {item.body}
              </div>
              <button
                onClick={() => copyToClipboard(`${item.title}\n${item.body}`, i)}
                style={{ marginTop: 10, fontSize: 13 }}
              >
                {copiedIndex === i ? 'Tersalin!' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
