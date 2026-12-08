import { createContext } from 'react';

/** About Me 데이터 공유용 컨텍스트 - 직접 쓰지 말고 hooks/use-portfolio.js 의 usePortfolio 를 사용한다. */
const PortfolioContext = createContext(null);

export default PortfolioContext;
