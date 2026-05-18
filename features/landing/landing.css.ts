import { style } from '@vanilla-extract/css';

const colors = {
  mainGreen: '#4A6741',      // 클래식 세이지 그린
  hoverGreen: '#3A5233',     // 호버 시 진한 그린
  lightGreenBg: '#F4F6F2',   // 연한 배경색
  softBorder: '#E0E4D9',     // 테두리용 연그린
  white: '#FFFFFF',
  textDark: '#1a1a1a',
  textGray: '#666666',
};

export const landing = {
  hero: {
    container: style({
      backgroundColor: colors.lightGreenBg,
      paddingTop: '80px',
      paddingBottom: '80px',
      textAlign: 'center',
    }),
    title: style({
      fontSize: '48px',
      fontWeight: '700',
      color: colors.textDark,
      marginBottom: '24px',
      lineHeight: '1.3',
    }),
    subtitle: style({
      fontSize: '18px',
      color: colors.textGray,
      marginBottom: '40px',
      lineHeight: '1.6',
    }),
    buttons: style({
      display: 'flex',
      gap: '16px',
      justifyContent: 'center',
      flexWrap: 'wrap',
    }),
    primaryButton: style({
      backgroundColor: colors.mainGreen,
      color: colors.white,
      padding: '14px 32px',
      fontSize: '16px',
      fontWeight: '600',
      borderRadius: '8px',
      border: 'none',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-block',
      transition: 'all 0.3s ease',
      ':hover': {
        backgroundColor: colors.hoverGreen,
        transform: 'translateY(-2px)',
        boxShadow: '0 8px 16px rgba(74, 103, 65, 0.2)',
      },
    }),
    outlineButton: style({
      backgroundColor: 'transparent',
      color: colors.mainGreen,
      padding: '14px 32px',
      fontSize: '16px',
      fontWeight: '600',
      borderRadius: '8px',
      border: `2px solid ${colors.mainGreen}`,
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-block',
      transition: 'all 0.3s ease',
      ':hover': {
        backgroundColor: colors.white,
        transform: 'translateY(-2px)',
      },
    }),
  },
  problem: {
    container: style({
      paddingTop: '80px',
      paddingBottom: '80px',
      backgroundColor: colors.white,
    }),
    title: style({
      fontSize: '36px',
      fontWeight: '700',
      color: colors.textDark,
      marginBottom: '60px',
      textAlign: 'center',
    }),
    grid: style({
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '40px',
      gridAutoRows: 'minmax(auto, 1fr)',
      alignItems: 'stretch',
    }),
    card: style({
      padding: '32px',
      backgroundColor: '#F9FAFA',
      borderRadius: '12px',
      border: `1px solid ${colors.softBorder}`,
      transition: 'all 0.3s ease',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      ':hover': {
        borderColor: colors.mainGreen,
        boxShadow: '0 8px 24px rgba(74, 103, 65, 0.1)',
        transform: 'translateY(-4px)',
      },
    }),
    icon: style({
      fontSize: '48px',
      marginBottom: '20px',
    }),
    cardTitle: style({
      fontSize: '20px',
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: '12px',
    }),
    description: style({
      fontSize: '16px',
      color: colors.textGray,
      marginBottom: '16px',
      lineHeight: '1.6',
      whiteSpace: 'pre-wrap', 
      wordBreak: 'keep-all',
    }),
    example: style({
      fontSize: '14px',
      backgroundColor: colors.white,
      padding: '12px',
      borderRadius: '8px',
      color: colors.mainGreen,
      fontWeight: '500',
      border: `1px solid ${colors.softBorder}`,
      whiteSpace: 'pre-wrap', 
      wordBreak: 'keep-all',
    }),
  },
  // solution: {
  //   container: style({
  //     paddingTop: '80px',
  //     paddingBottom: '80px',
  //     backgroundColor: colors.lightGreenBg,
  //   }),
  //   title: style({
  //     fontSize: '36px',
  //     fontWeight: '700',
  //     color: colors.textDark,
  //     marginBottom: '60px',
  //     textAlign: 'center',
  //   }),
  //   grid: style({
  //     display: 'grid',
  //     gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  //     gap: '40px',
  //   }),
  //   item: style({
  //     textAlign: 'center',
  //   }),
  //   icon: style({
  //     fontSize: '48px',
  //     marginBottom: '16px',
  //   }),
  //   itemTitle: style({
  //     fontSize: '18px',
  //     fontWeight: '600',
  //     color: colors.textDark,
  //     marginBottom: '12px',
  //   }),
  //   itemDescription: style({
  //     fontSize: '15px',
  //     color: colors.textGray,
  //     lineHeight: '1.6',
  //     whiteSpace: 'pre-wrap', 
  //     wordBreak: 'keep-all',
  //   }),
  // },
  solution: {
    container: style({
      paddingTop: '80px',
      paddingBottom: '80px',
      backgroundColor: colors.lightGreenBg,
    }),
    title: style({
      fontSize: '36px',
      fontWeight: '700',
      color: colors.textDark,
      marginBottom: '60px',
      textAlign: 'center',
    }),
    // 💡 이 부분을 수정합니다!
    grid: style({
      display: 'grid',
      // 기본적(모바일/태블릿)으로는 화면 크기에 맞춰 유연하게 배치되거나 2~3열로 보입니다.
      gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
      gap: '40px',
      
      // 🖥️ 화면 너비가 1024px 이상인 데스크톱 환경에서는 무조건 5열로 고정!
      '@media': {
        'screen and (min-width: 1024px)': {
          gridTemplateColumns: 'repeat(5, 1fr)',
        },
      },
    }),
    item: style({
      textAlign: 'center',
    }),
    icon: style({
      fontSize: '48px',
      marginBottom: '16px',
    }),
    itemTitle: style({
      fontSize: '18px',
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: '12px',
    }),
    itemDescription: style({
      fontSize: '15px',
      color: colors.textGray,
      lineHeight: '1.6',
      whiteSpace: 'pre-wrap', 
      wordBreak: 'keep-all',
    }),
  },
  beta: {
    container: style({
      paddingTop: '80px',
      paddingBottom: '80px',
      backgroundColor: colors.white,
    }),
    wrapper: style({
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '60px',
      alignItems: 'center',
    }),
    content: style({
      paddingRight: '40px',
    }),
    title: style({
      fontSize: '32px',
      fontWeight: '700',
      color: colors.textDark,
      marginBottom: '24px',
    }),
    list: style({
      listStyle: 'none',
      padding: '0',
      marginBottom: '32px',
    }),
    listItem: style({
      fontSize: '16px',
      color: '#333333',
      marginBottom: '16px',
      paddingLeft: '32px',
      position: 'relative',
    }),
    image: style({
      width: '100%',
      height: 'auto',
      borderRadius: '12px',
      backgroundColor: colors.lightGreenBg,
      minHeight: '300px',
    }),
  },
  report: {
    container: style({
      paddingTop: '80px',
      paddingBottom: '80px',
      backgroundColor: colors.lightGreenBg,
    }),
    title: style({
      fontSize: '36px',
      fontWeight: '700',
      color: colors.textDark,
      marginBottom: '60px',
      textAlign: 'center',
    }),
    wrapper: style({
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '60px',
      alignItems: 'center',
    }),
    image: style({
      width: '100%',
      height: 'auto',
      borderRadius: '12px',
      backgroundColor: '#E8EDE6',
      minHeight: '350px',
    }),
    content: style({
      paddingLeft: '40px',
    }),
    highlight: style({
      fontSize: '15px',
      color: '#333333',
      marginBottom: '20px',
      lineHeight: '1.8',
      paddingLeft: '20px',
      borderLeft: `4px solid ${colors.mainGreen}`,
    }),
  },
  cta: {
    container: style({
      paddingTop: '80px',
      paddingBottom: '80px',
      backgroundColor: colors.mainGreen,
      textAlign: 'center',
      color: colors.white,
    }),
    title: style({
      fontSize: '40px',
      fontWeight: '700',
      marginBottom: '24px',
    }),
    subtitle: style({
      fontSize: '18px',
      marginBottom: '40px',
      lineHeight: '1.6',
      opacity: '0.95',
    }),
    buttons: style({
      display: 'flex',
      gap: '16px',
      justifyContent: 'center',
      flexWrap: 'wrap',
    }),
    ctaButton: style({
      backgroundColor: colors.white,
      color: colors.mainGreen,
      padding: '14px 32px',
      fontSize: '16px',
      fontWeight: '600',
      borderRadius: '8px',
      border: 'none',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-block',
      transition: 'all 0.3s ease',
      ':hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
      },
    }),
    outlineButton: style({
      backgroundColor: 'transparent',
      color: colors.white,
      padding: '14px 32px',
      fontSize: '16px',
      fontWeight: '600',
      borderRadius: '8px',
      border: `2px solid ${colors.white}`,
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-block',
      transition: 'all 0.3s ease',
      ':hover': {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        transform: 'translateY(-2px)',
      },
    }),
  },
};