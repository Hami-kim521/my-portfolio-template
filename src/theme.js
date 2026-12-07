import { createTheme } from '@mui/material/styles';

/** 색상은 index.css 의 CSS 변수(컬러 팔레트 디자인 시스템)를 참조합니다. */
const theme = createTheme({
  palette: {
    primary: { main: '#FC6112', light: '#FF8A4D', dark: '#D94E08' },
    secondary: { main: '#1F1F23' },
  },
  typography: {
    fontFamily:
      '"Pretendard Variable", "Pretendard", -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif',
    h1: { fontWeight: 800 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
  },
  spacing: 8,
  components: {
    // CssBaseline 이 body 를 흰 배경으로 덮어쓰지 않도록 디자인 시스템 변수를 지정
    // (palette 에 var() 를 직접 넣으면 MUI 색상 계산에서 오류가 나므로 여기서 처리)
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: 'var(--color-bg-primary)',
          color: 'var(--color-text-primary)',
        },
      },
    },
    MuiButton: {
      // MUI 최신 버전은 containedPrimary 키 대신 variants 로 조합별 스타일을 지정한다.
      variants: [
        {
          props: { variant: 'contained', color: 'primary' },
          style: {
            backgroundColor: 'var(--color-button-primary)',
            color: 'var(--color-button-text)',
            '&:hover': { backgroundColor: 'var(--color-button-hover)' },
          },
        },
      ],
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: 'var(--color-link)',
          '&:hover': { color: 'var(--color-link-hover)' },
        },
      },
    },
  },
});

export default theme;
