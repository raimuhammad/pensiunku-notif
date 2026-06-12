# PensiunKu Content Generator

Web app untuk generate caption Instagram dan push notification dari brief singkat, dengan advanced options (tone, bahasa, target audiens, panjang, CTA, emoji, hashtag, personalisasi token).

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Anthropic Claude API (`claude-sonnet-4-6`)

## 1. Jalankan secara lokal

```bash
npm install
cp .env.example .env.local
```

Buka `.env.local` dan isi `ANTHROPIC_API_KEY` dengan API key dari [console.anthropic.com](https://console.anthropic.com/).

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## 2. Upload ke GitHub

```bash
git init
git add .
git commit -m "Initial commit: PensiunKu content generator"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA_REPO.git
git push -u origin main
```

Ganti `USERNAME` dan `NAMA_REPO` dengan punya Anda. Buat repo kosong dulu di GitHub (tanpa README) sebelum push.

## 3. Deploy ke Vercel

1. Buka [vercel.com](https://vercel.com), login dengan akun GitHub.
2. Klik **Add New → Project**, pilih repo yang baru di-push.
3. Vercel akan auto-detect sebagai project Next.js — biarkan default settings.
4. Sebelum klik Deploy, buka bagian **Environment Variables** dan tambahkan:
   - Key: `ANTHROPIC_API_KEY`
   - Value: API key Anda dari console.anthropic.com
5. Klik **Deploy**. Tunggu 1-2 menit, app akan live di URL `*.vercel.app`.

Setiap kali push commit baru ke `main`, Vercel akan otomatis re-deploy.

## Struktur project

```
app/
├── layout.tsx          # Root layout
├── page.tsx            # Halaman utama (form + hasil)
├── globals.css         # Styling global
└── api/
    └── generate/
        └── route.ts     # API endpoint yang panggil Claude
```

## Catatan

- API key disimpan sebagai environment variable di server, tidak pernah dikirim ke browser.
- Untuk mengubah model atau menambah field advanced options baru, edit `app/api/generate/route.ts` dan `app/page.tsx`.
