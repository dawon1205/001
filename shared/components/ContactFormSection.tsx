'use client';

import React, { useState } from 'react';
import { Container } from '@/shared/components/Container';
import { contactStyles } from './contact.css';

export const ContactFormSection: React.FC = () => {
  const [formData, setFormData] = useState({
    userType: 'parent',
    name: '',
    email: '',
    phone: '',
    studentGrade: '',
    problem: '',
    engMathTerms: false,
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        userType: 'parent',
        name: '',
        email: '',
        phone: '',
        studentGrade: '',
        problem: '',
        engMathTerms: false,
        message: '',
      });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <section id="contact" className={contactStyles.container}>
      <Container>
        <div className={contactStyles.wrapper}>
          <div className={contactStyles.content}>
            <h2 className={contactStyles.title}>베타 프로그램 신청</h2>
            <p className={contactStyles.description}>
              아래 정보를 입력하면, 너드수학 팀이 빠르게 연락드리겠습니다.
            </p>
          </div>

          {submitted ? (
            <div className={contactStyles.successMessage}>
              <div className={contactStyles.successIcon}>✓</div>
              <h3 className={contactStyles.successTitle}>신청이 완료되었습니다!</h3>
              <p className={contactStyles.successText}>
                담당자가 24시간 내에 연락드리겠습니다.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={contactStyles.form}>
              <div className={contactStyles.formGroup}>
                <label className={contactStyles.label}>구분 *</label>
                <select
                  name="userType"
                  value={formData.userType}
                  onChange={handleChange}
                  className={contactStyles.select}
                >
                  <option value="parent">학부모</option>
                  <option value="student">학생</option>
                </select>
              </div>

              <div className={contactStyles.formGroup}>
                <label className={contactStyles.label}>이름 *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="이름을 입력하세요"
                  required
                  className={contactStyles.input}
                />
              </div>

              <div className={contactStyles.formGroup}>
                <label className={contactStyles.label}>이메일 *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  required
                  className={contactStyles.input}
                />
              </div>

              <div className={contactStyles.formGroup}>
                <label className={contactStyles.label}>연락처</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="010-1234-5678"
                  className={contactStyles.input}
                />
              </div>

              {formData.userType === 'parent' && (
                <div className={contactStyles.formGroup}>
                  <label className={contactStyles.label}>자녀 학년</label>
                  <select
                    name="studentGrade"
                    value={formData.studentGrade}
                    onChange={handleChange}
                    className={contactStyles.select}
                  >
                    <option value="">선택하세요</option>
                    <option value="elementary">초등학교</option>
                    <option value="middle">중학교</option>
                    <option value="high">고등학교</option>
                  </select>
                </div>
              )}

              <div className={contactStyles.formGroup}>
                <label className={contactStyles.label}>가장 큰 어려움 *</label>
                <select
                  name="problem"
                  value={formData.problem}
                  onChange={handleChange}
                  required
                  className={contactStyles.select}
                >
                  <option value="">선택하세요</option>
                  <option value="terminology">영어 수학 용어를 모름</option>
                  <option value="interpretation">문제 문장을 이해하기 어려움</option>
                  <option value="both">둘 다</option>
                </select>
              </div>

              <div className={contactStyles.formGroup}>
                <label className={contactStyles.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="engMathTerms"
                    checked={formData.engMathTerms}
                    onChange={handleChange}
                    className={contactStyles.checkbox}
                  />
                  영어 수학 용어 문제에 공감합니다
                </label>
              </div>

              <div className={contactStyles.formGroup}>
                <label className={contactStyles.label}>추가 메시지</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="추가로 전하고 싶은 말씀이 있으신가요?"
                  className={contactStyles.textarea}
                  rows={4}
                />
              </div>

              <button type="submit" className={contactStyles.submitButton}>
                베타 프로그램 신청하기
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
};
