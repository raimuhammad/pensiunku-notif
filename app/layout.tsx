import './globals.css';

export const metadata = {
  title: 'PensiunKu Content Generator',
  description: 'Generate caption Instagram dan push notification dari brief singkat',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
