import { createContext, useContext } from 'react';
import { DEFAULT_GRAPHICS_WORKS, DEFAULT_WEB_PROJECTS, PROFILE } from '../data/portfolioData';

export const PortfolioContext = createContext({
  profile: PROFILE,
  webProjects: DEFAULT_WEB_PROJECTS,
  graphicsWorks: DEFAULT_GRAPHICS_WORKS,
  loading: false,
  source: 'seeded',
  refreshPortfolio: async () => {},
});

export function usePortfolio() {
  return useContext(PortfolioContext);
}
