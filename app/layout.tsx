import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '너드수학 | 영어 수학 문제 해석 전문',
  description: '영어 수학 용어와 문제 문장 해석을 전문으로 학습하는 교육 서비스입니다.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        {children}
      </body>
    </html>
  );
}
