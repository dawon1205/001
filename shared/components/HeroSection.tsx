'use client';

import React from 'react';
import Link from 'next/link';
import { Container } from '@/shared/components/Container';
import { landing } from '@/features/landing/landing.css';

export const HeroSection: React.FC = () => {
  return (
    <section className={landing.hero.container}>
      <Container>
        <h1 className={landing.hero.title}>
          영어 수학 문제,<br />
          계산보다 해석에서 막히고 있지 않나요?
        </h1>
        <p className={landing.hero.subtitle}>
          너드수학은 영어 수학 용어와 문제 문장 해석을 전문으로 학습하는 교육 서비스입니다.
          <br />
          개념은 안다면, 영어가 문제일 수 있습니다.
        </p>
        <div className={landing.hero.buttons}>
          <Link href="#beta" className={landing.hero.primaryButton}>
            베타 프로그램 참여하기
          </Link>
          <Link href="#pricing" className={landing.hero.outlineButton}>
            가격 확인하기
          </Link>
        </div>
      </Container>
    </section>
  );
};
