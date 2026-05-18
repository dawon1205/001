import { style } from '@vanilla-extract/css';

// 색상 상수 정의
const colors = {
  mainGreen: '#4A6741',      // 세이지 그린
  hoverGreen: '#3A5233',     // 호버 시 진한 그린
  lightGreenBg: '#F4F6F2',   // 연한 그린 배경 (성공 메시지용)
  focusGreen: 'rgba(74, 103, 65, 0.1)', // 포커스 시 은은한 강조
};

export const contactStyles = {
  container: style({
    backgroundColor: '#FFFFFF',
    paddingTop: '80px',
    paddingBottom: '80px',
  }),

  wrapper: style({
    maxWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto',
  }),

  content: style({
    marginBottom: '48px',
    textAlign: 'center',
  }),

  title: style({
    fontSize: '36px',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '16px',
  }),

  description: style({
    fontSize: '16px',
    color: '#666666',
    lineHeight: '1.6',
  }),

  form: style({
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  }),

  formGroup: style({
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  }),

  label: style({
    fontSize: '15px',
    fontWeight: '600',
    color: '#333333',
  }),

  checkboxLabel: style({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '15px',
    color: '#333333',
    cursor: 'pointer',
  }),

  checkbox: style({
    width: '18px',
    height: '18px',
    cursor: 'pointer',
    accentColor: colors.mainGreen, // 체크박스 자체 색상도 그린으로!
  }),

  input: style({
    padding: '12px 16px',
    fontSize: '15px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontFamily: 'inherit',
    transition: 'border-color 0.3s ease',
    ':focus': {
      outline: 'none',
      borderColor: colors.mainGreen, // 파란색 -> 그린
      boxShadow: `0 0 0 3px ${colors.focusGreen}`,
    },
  }),

  select: style({
    padding: '12px 16px',
    fontSize: '15px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontFamily: 'inherit',
    backgroundColor: '#FFFFFF',
    cursor: 'pointer',
    transition: 'border-color 0.3s ease',
    ':focus': {
      outline: 'none',
      borderColor: colors.mainGreen,
      boxShadow: `0 0 0 3px ${colors.focusGreen}`,
    },
  }),

  textarea: style({
    padding: '12px 16px',
    fontSize: '15px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontFamily: 'inherit',
    resize: 'vertical',
    transition: 'border-color 0.3s ease',
    ':focus': {
      outline: 'none',
      borderColor: colors.mainGreen,
      boxShadow: `0 0 0 3px ${colors.focusGreen}`,
    },
  }),

  submitButton: style({
    padding: '14px 32px',
    fontSize: '16px',
    fontWeight: '600',
    backgroundColor: colors.mainGreen, // 버튼 배경색 그린!
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginTop: '8px',
    ':hover': {
      backgroundColor: colors.hoverGreen, // 호버 시 진한 그린!
      transform: 'translateY(-2px)',
      boxShadow: `0 8px 16px rgba(74, 103, 65, 0.2)`,
    },
  }),

  successMessage: style({
    padding: '40px',
    backgroundColor: colors.lightGreenBg, // 성공 메시지 배경도 그린
    borderRadius: '12px',
    textAlign: 'center',
    border: `2px solid ${colors.mainGreen}`,
  }),

  successIcon: style({
    fontSize: '48px',
    marginBottom: '16px',
    color: colors.mainGreen,
  }),

  successTitle: style({
    fontSize: '24px',
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: '12px',
  }),

  successText: style({
    fontSize: '15px',
    color: '#666666',
    lineHeight: '1.6',
  }),
};
