import React, { createContext, useContext, useState, useEffect } from 'react';
import { PortfolioProject } from '../types';
import { PROJECTS as DEFAULT_PROJECTS } from '../data';
import c2 from '../assets/images/SaveInta.com_464977281_17878142712177789_7002184115876857922_n.jpg';

export interface InstagramPost {
  id: string;
  imageUrl: string;
  likes: number;
  comments: number;
  caption: string;
  permalink: string;
}

interface PortfolioContextType {
  projects: PortfolioProject[];
  instagramFeed: InstagramPost[];
  instagramUsername: string;
  isLoading: boolean;
  addProject: (project: Omit<PortfolioProject, 'id'>) => Promise<void>;
  updateProject: (id: string, updated: Partial<PortfolioProject>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  resetProjects: () => Promise<void>;
  addInstagramPost: (post: Omit<InstagramPost, 'id'>) => Promise<void>;
  updateInstagramPost: (id: string, updated: Partial<InstagramPost>) => Promise<void>;
  deleteInstagramPost: (id: string) => Promise<void>;
  resetInstagramFeed: () => Promise<void>;
  updateInstagramUsername: (username: string) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

const DEFAULT_INSTAGRAM_FEED: InstagramPost[] = [
  {
    id: "ig-1",
    imageUrl: c2,
    likes: 120,
    comments: 8,
    caption: "Bases de maquetas \"Repentinas\" en madera de encino nacional y MDF de alta densidad. Diseñadas a la medida para alumnos de arquitectura con ensamble rápido y absoluta precisión. #carpinteria #arquitectura #maquetacion",
    permalink: "https://instagram.com"
  }
];

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [instagramFeed, setInstagramFeed] = useState<InstagramPost[]>([]);
  const [instagramUsername, setInstagramUsername] = useState('@arq.olivermerancio');
  const [isLoading, setIsLoading] = useState(true);

  // Load from local storage on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const storedProjects = localStorage.getItem('ww_projects');
      if (storedProjects) {
        try {
          setProjects(JSON.parse(storedProjects));
        } catch (e) {
          setProjects(DEFAULT_PROJECTS);
        }
      } else {
        setProjects(DEFAULT_PROJECTS);
        localStorage.setItem('ww_projects', JSON.stringify(DEFAULT_PROJECTS));
      }

      const storedFeed = localStorage.getItem('ww_instagram_feed');
      if (storedFeed) {
        try {
          const parsed = JSON.parse(storedFeed);
          if (parsed.length > 1) {
            setInstagramFeed(DEFAULT_INSTAGRAM_FEED);
            localStorage.setItem('ww_instagram_feed', JSON.stringify(DEFAULT_INSTAGRAM_FEED));
          } else {
            setInstagramFeed(parsed);
          }
        } catch (e) {
          setInstagramFeed(DEFAULT_INSTAGRAM_FEED);
        }
      } else {
        setInstagramFeed(DEFAULT_INSTAGRAM_FEED);
        localStorage.setItem('ww_instagram_feed', JSON.stringify(DEFAULT_INSTAGRAM_FEED));
      }

      const storedUsername = localStorage.getItem('ww_instagram_username');
      if (storedUsername) {
        setInstagramUsername(storedUsername);
      }

      setIsLoading(false);
    }, 1200); // Simulated network latency for database fetch!

    return () => clearTimeout(timer);
  }, []);

  const simulateNetworkRequest = () => new Promise<void>((resolve) => setTimeout(resolve, 800));

  const addProject = async (project: Omit<PortfolioProject, 'id'>) => {
    setIsLoading(true);
    await simulateNetworkRequest();
    const newProject: PortfolioProject = {
      ...project,
      id: `project-${Date.now()}`
    };
    const updated = [newProject, ...projects];
    setProjects(updated);
    localStorage.setItem('ww_projects', JSON.stringify(updated));
    setIsLoading(false);
  };

  const updateProject = async (id: string, updatedFields: Partial<PortfolioProject>) => {
    setIsLoading(true);
    await simulateNetworkRequest();
    const updated = projects.map(p => p.id === id ? { ...p, ...updatedFields } : p);
    setProjects(updated);
    localStorage.setItem('ww_projects', JSON.stringify(updated));
    setIsLoading(false);
  };

  const deleteProject = async (id: string) => {
    setIsLoading(true);
    await simulateNetworkRequest();
    const updated = projects.filter(p => p.id !== id);
    setProjects(updated);
    localStorage.setItem('ww_projects', JSON.stringify(updated));
    setIsLoading(false);
  };

  const resetProjects = async () => {
    setIsLoading(true);
    await simulateNetworkRequest();
    setProjects(DEFAULT_PROJECTS);
    localStorage.setItem('ww_projects', JSON.stringify(DEFAULT_PROJECTS));
    setIsLoading(false);
  };

  const addInstagramPost = async (post: Omit<InstagramPost, 'id'>) => {
    setIsLoading(true);
    await simulateNetworkRequest();
    const newPost: InstagramPost = {
      ...post,
      id: `ig-${Date.now()}`
    };
    const updated = [newPost, ...instagramFeed];
    setInstagramFeed(updated);
    localStorage.setItem('ww_instagram_feed', JSON.stringify(updated));
    setIsLoading(false);
  };

  const updateInstagramPost = async (id: string, updatedFields: Partial<InstagramPost>) => {
    setIsLoading(true);
    await simulateNetworkRequest();
    const updated = instagramFeed.map(item => item.id === id ? { ...item, ...updatedFields } : item);
    setInstagramFeed(updated);
    localStorage.setItem('ww_instagram_feed', JSON.stringify(updated));
    setIsLoading(false);
  };

  const deleteInstagramPost = async (id: string) => {
    setIsLoading(true);
    await simulateNetworkRequest();
    const updated = instagramFeed.filter(item => item.id !== id);
    setInstagramFeed(updated);
    localStorage.setItem('ww_instagram_feed', JSON.stringify(updated));
    setIsLoading(false);
  };

  const resetInstagramFeed = async () => {
    setIsLoading(true);
    await simulateNetworkRequest();
    setInstagramFeed(DEFAULT_INSTAGRAM_FEED);
    localStorage.setItem('ww_instagram_feed', JSON.stringify(DEFAULT_INSTAGRAM_FEED));
    setIsLoading(false);
  };

  const updateInstagramUsername = (username: string) => {
    setInstagramUsername(username);
    localStorage.setItem('ww_instagram_username', username);
  };

  return (
    <PortfolioContext.Provider value={{
      projects,
      instagramFeed,
      instagramUsername,
      isLoading,
      addProject,
      updateProject,
      deleteProject,
      resetProjects,
      addInstagramPost,
      updateInstagramPost,
      deleteInstagramPost,
      resetInstagramFeed,
      updateInstagramUsername
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
