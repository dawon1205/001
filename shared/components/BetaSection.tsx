'use client';

import React from 'react';
import Link from 'next/link';
import { Container } from '@/shared/components/Container';
import { landing } from '@/features/landing/landing.css';


export const BetaSection: React.FC = () => {
  return (
    <section id="beta" className={landing.beta.container}>
      <Container>
        <div className={landing.beta.wrapper}>
          <div className={landing.beta.content}>
            <h2 className={landing.beta.title}>
              너드수학 베타 프로그램
            </h2>
            <ul className={landing.beta.list}>
              <li className={landing.beta.listItem}>
                <strong>대상:</strong> 국제학교 또는 영어 수학을 학습하는 모든 학생
              </li>
              <li className={landing.beta.listItem}>
                <strong>제공:</strong> 영어 수학 진단, 맞춤형 학습, 개인별 리포트, 전문가 피드백
              </li>
              <li className={landing.beta.listItem}>
                <strong>목표:</strong> 영어 수학 문제 해석력 80% 이상 개선
              </li>
              <li className={landing.beta.listItem}>
                <strong>기간:</strong> 2~4주 집중 프로그램
              </li>
              <li className={landing.beta.listItem}>
                <strong>특혜:</strong> 베타 참여자는 정가의 50% 할인 가격으로 진행
              </li>
            </ul>
            <Link href="#contact" className={landing.hero.primaryButton}>
              베타 참여 신청하기
            </Link>
          </div>
          <div className={landing.beta.image} />
        </div>
      </Container>
    </section>
  );
};