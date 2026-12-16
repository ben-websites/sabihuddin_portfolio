import { useEffect, useState, useCallback } from 'react';
import { DEFAULT_GRAPHICS_WORKS, DEFAULT_WEB_PROJECTS } from '../data/portfolioData';
import { fetchGraphicsWorks, fetchWebProjects } from '../services/firestoreService';
import { PortfolioContext } from './portfolioStore';

export function PortfolioProvider({ children }) {
  const [webProjects, setWebProjects] = useState(DEFAULT_WEB_PROJECTS);
  const [graphicsWorks, setGraphicsWorks] = useState(DEFAULT_GRAPHICS_WORKS);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState('seeded');

  const refreshPortfolio = useCallback(async () => {
    try {
      const [remoteProjects, remoteGraphics] = await Promise.all([
        fetchWebProjects().catch(() => []),
        fetchGraphicsWorks().catch(() => []),
      ]);

      if (remoteProjects.length > 0) {
        setWebProjects(remoteProjects);
        setSource('firestore');
      }
      if (remoteGraphics.length > 0) {
        setGraphicsWorks(remoteGraphics);
        setSource('firestore');
      }
    } catch {
      // Gracefully keep Cloudinary-backed defaults if offline or rules restrict public read
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchWebProjects().catch(() => []),
      fetchGraphicsWorks().catch(() => []),
    ])
      .then(([remoteProjects, remoteGraphics]) => {
        if (!active) return;
        if (remoteProjects.length > 0) {
          setWebProjects(remoteProjects);
          setSource('firestore');
        }
        if (remoteGraphics.length > 0) {
          setGraphicsWorks(remoteGraphics);
          setSource('firestore');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <PortfolioContext.Provider
      value={{ webProjects, graphicsWorks, loading, source, refreshPortfolio }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}
