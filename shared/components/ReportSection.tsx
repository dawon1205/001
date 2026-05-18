'use client';

import React from 'react';
import { Container } from '@/shared/components/Container';
import { landing } from '@/features/landing/landing.css';


export const ReportSection: React.FC = () => {
  return (
    <section className={landing.report.container}>
      <Container>
        <h2 className={landing.report.title}>
          학부모가 받게 될 리포트
        </h2>
        <div className={landing.report.wrapper}>
          <div className={landing.report.image} />
          <div className={landing.report.content}>
            <p className={landing.report.highlight}>
              <strong>우리 아이가 자주 모르는 영어 수학 용어</strong>
              <br />
              sum, difference, quotient, per, unit rate 등
            </p>
            <p className={landing.report.highlight}>
              <strong>자주 막히는 문장 패턴</strong>
              <br />
              "twice as much as", "less than", "estimated to" 등
            </p>
            <p className={landing.report.highlight}>
              <strong>개념 부족 vs 용어 해석 부족</strong>
              <br />
              수학 개념은 충분하지만, 영어 표현 때문에 오답이 나는 패턴 분석
            </p>
            <p className={landing.report.highlight}>
              <strong>다음 학습 추천</strong>
              <br />
              약점을 보완하기 위한 맞춤형 학습 경로 제안
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
