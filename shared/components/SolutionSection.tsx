'use client';

import React from 'react';
import { Container } from '@/shared/components/Container';
import { landing } from '@/features/landing/landing.css';

import { SolutionItem } from '@/shared/types';
const solutions: SolutionItem[] = [
  {
    id: 'terminology',
    icon: '📖',
    title: '영어 수학 용어 학습',
    description: '자주 나오는 용어를 맥락과 함께 배웁니다',
  },
  {
    id: 'sentence',
    icon: '📝',
    title: '문제 문장 해석 연습',
    description: '수학 문제의 핵심 표현을 익습니다',
  },
  {
    id: 'analysis',
    icon: '🎯',
    title: '오답 원인 분석',
    description: '개념 부족인지 용어 부족인지 구분합니다',
  },
  {
    id: 'report',
    icon: '📊',
    title: '개인별 약점 리포트',
    description: '학부모와 학생이 이해하는\n맞춤형 리포트',
  },
  {
    id: 'feedback',
    icon: '💬',
    title: '전문가 피드백',
    description: '영어와 수학을 함께 이해하는 코칭',
  },
];

export const SolutionSection: React.FC = () => {
  return (
    <section className={landing.solution.container}>
      <Container>
        <h2 className={landing.solution.title}>
          너드수학은 이렇게 해결합니다
        </h2>
        <div className={landing.solution.grid}>
          {solutions.map((solution) => (
            <div key={solution.id} className={landing.solution.item}>
              <div className={landing.solution.icon}>{solution.icon}</div>
              <h3 className={landing.solution.itemTitle}>{solution.title}</h3>
              <p className={landing.solution.itemDescription}>
                {solution.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};