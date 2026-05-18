'use client';

import React from 'react';
import Link from 'next/link';
import { Container } from '@/shared/components/Container';
import { landing } from '@/features/landing/landing.css';


export const CtaSection: React.FC = () => {
  return (
    <section className={landing.cta.container}>
      <Container>
        <h2 className={landing.cta.title}>
          지금 바로 시작하세요
        </h2>
        <p className={landing.cta.subtitle}>
          영어 수학 문제 해석력을 높이고 싶다면,<br />
          너드수학의 베타 프로그램에 지금 참여하세요.
        </p>
        <div className={landing.cta.buttons}>
          <Link href="#contact" className={landing.cta.ctaButton}>
            베타 참여 신청
          </Link>
          <Link href="#pricing" className={landing .cta.outlineButton}>
            가격 확인
          </Link>
        </div>
      </Container>
    </section>
  );
};
