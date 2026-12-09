import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import '@fontsource-variable/mona-sans/wght.css';
import '@fontsource/playfair-display/latin-500.css';
import '@fontsource/playfair-display/latin-700.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import App from './App.jsx';
import { PortfolioProvider } from './context/portfolio-provider.jsx';
import theme from './theme.js';
import './index.css';
import './styles/home.css';

// GitHub Pages 는 서버 라우팅이 없으므로 HashRouter 를 사용합니다.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <PortfolioProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </PortfolioProvider>
    </ThemeProvider>
  </StrictMode>,
);
