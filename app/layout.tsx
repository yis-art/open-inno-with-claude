import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Open Innovation with Claude Code - AI 협업 아젠다 플랫폼',
  description: 'MYSC Impact Family 기업들이 공유하는 AI 연구·개발 아젠다를 탐색하고, 대학생팀, AI 개발자, 소셜벤처와 함께 문제를 해결하세요',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="bg-gray-50 antialiased">
        {children}
      </body>
    </html>
  );
}
