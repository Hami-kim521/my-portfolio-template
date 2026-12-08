import { useContext } from 'react';

import PortfolioContext from '../context/portfolio-context';

/**
 * usePortfolio - { aboutMeData, setAboutMeData, homeData } 를 돌려주는 훅
 *
 * Example usage:
 * const { aboutMeData } = usePortfolio();
 */
export default function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error('usePortfolio 는 PortfolioProvider 안에서만 사용할 수 있습니다.');
  return context;
}
