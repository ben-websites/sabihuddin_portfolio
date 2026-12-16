import { useEffect, useState, useCallback } from 'react';
import { DEFAULT_GRAPHICS_WORKS, DEFAULT_WEB_PROJECTS, PROFILE } from '../data/portfolioData';
import {
  fetchGraphicsWorks,
  fetchSiteProfile,
  fetchWebProjects,
} from '../services/firestoreService';
import { PortfolioContext } from './portfolioStore';

function mergeProfile(remote) {
  if (!remote) return PROFILE;
  const primaryPhone = remote.phoneDisplay || PROFILE.phoneDisplay;
  const secondaryPhone = remote.secondaryPhoneDisplay || PROFILE.secondaryPhoneDisplay;
  const primaryEmail = remote.email || PROFILE.email;
  const secondaryEmail = remote.secondaryEmail || PROFILE.secondaryEmail;

  const toTel = (num) => {
    const clean = String(num || '').replace(/[^0-9+]/g, '');
    if (clean.startsWith('03') && clean.length === 11) return `tel:+92${clean.slice(1)}`;
    return `tel:${clean}`;
  };

  return {
    ...PROFILE,
    ...remote,
    phoneDisplay: primaryPhone,
    phoneRaw: toTel(primaryPhone).replace('tel:', ''),
    secondaryPhoneDisplay: secondaryPhone,
    secondaryPhoneRaw: toTel(secondaryPhone).replace('tel:', ''),
    phones: [
      ...(primaryPhone ? [{ display: primaryPhone, href: toTel(primaryPhone) }] : []),
      ...(secondaryPhone ? [{ display: secondaryPhone, href: toTel(secondaryPhone) }] : []),
    ],
    email: primaryEmail,
    secondaryEmail,
    emails: [primaryEmail, secondaryEmail].filter(Boolean),
  };
}

export function PortfolioProvider({ children }) {
  const [profile, setProfile] = useState(PROFILE);
  const [webProjects, setWebProjects] = useState(DEFAULT_WEB_PROJECTS);
  const [graphicsWorks, setGraphicsWorks] = useState(DEFAULT_GRAPHICS_WORKS);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState('seeded');

  const refreshPortfolio = useCallback(async () => {
    try {
      const [remoteProfile, remoteProjects, remoteGraphics] = await Promise.all([
        fetchSiteProfile().catch(() => null),
        fetchWebProjects().catch(() => []),
        fetchGraphicsWorks().catch(() => []),
      ]);

      if (remoteProfile) {
        setProfile(mergeProfile(remoteProfile));
        setSource('firestore');
      }
      if (remoteProjects.length > 0) {
        setWebProjects(remoteProjects);
        setSource('firestore');
      }
      if (remoteGraphics.length > 0) {
        setGraphicsWorks(remoteGraphics);
        setSource('firestore');
      }
    } catch {
      // Keep Cloudinary-backed defaults gracefully
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchSiteProfile().catch(() => null),
      fetchWebProjects().catch(() => []),
      fetchGraphicsWorks().catch(() => []),
    ])
      .then(([remoteProfile, remoteProjects, remoteGraphics]) => {
        if (!active) return;
        if (remoteProfile) {
          setProfile(mergeProfile(remoteProfile));
          setSource('firestore');
        }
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
      value={{ profile, webProjects, graphicsWorks, loading, source, refreshPortfolio }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}
