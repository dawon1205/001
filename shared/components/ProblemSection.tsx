'use client';

import React from 'react';
import { Container } from '@/shared/components/Container';
import { landing } from '@/features/landing/landing.css';
import { ProblemItem } from '@/shared/types';

const problems: ProblemItem[] = [
  {
    id: 'terminology',
    icon: '📚',
    title: '영어 수학 용어',
    description: '개념은 알지만 영어로 물으니 모르겠어요',
    example: 'sum, difference, quotient, per, unit rate...',
  },
  {
    id: 'interpretation',
    icon: '🔍',
    title: '문제 문장 해석',
    description: '문장을 읽고 무엇을 묻는지 이해하기 어려워요',
    example: '"twice less than", "estimated to" 등\n표현 이해',
  },
  {
    id: 'accuracy',
    icon: '✏️',
    title: '풀이는 맞는데 오답',
    description: '개념 부족이 아니라 용어/문장 이해 부족이에요',
    example: '실제로는 풀 수 있지만\n문제를 잘못 이해해 오답',
  },
];

export const ProblemSection: React.FC = () => {
  return (
    <section className={landing.problem.container}>
      <Container>
        <h2 className={landing.problem.title}>
          우리 아이들이 막히는 부분, 정확히 알고 계신가요?
        </h2>
        <div className={landing.problem.grid}>
          {problems.map((problem) => (
            <div key={problem.id} className={landing.problem.card}>
              <div className={landing.problem.icon}>{problem.icon}</div>
              <h3 className={landing.problem.cardTitle}>{problem.title}</h3>
              <p className={landing.problem.description}>{problem.description}</p>
              <div className={landing.problem.example}>{problem.example}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};