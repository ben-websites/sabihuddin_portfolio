import { createContext, useContext } from 'react';
import { DEFAULT_GRAPHICS_WORKS, DEFAULT_WEB_PROJECTS } from '../data/portfolioData';

export const PortfolioContext = createContext({
  webProjects: DEFAULT_WEB_PROJECTS,
  graphicsWorks: DEFAULT_GRAPHICS_WORKS,
  loading: false,
  source: 'seeded',
  refreshPortfolio: async () => {},
});

export function usePortfolio() {
  return useContext(PortfolioContext);
}
