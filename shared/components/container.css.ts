import { style } from '@vanilla-extract/css';

export const containerStyles = {
  base: style({
    maxWidth: '1200px',
    marginLeft: 'auto',
    marginRight: 'auto',
    paddingLeft: '20px',
    paddingRight: '20px',
    '@media': {
      'screen and (min-width: 768px)': {
        paddingLeft: '40px',
        paddingRight: '40px',
      },
    },
  }),
};

