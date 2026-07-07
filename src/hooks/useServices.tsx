import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import type { Service } from '../types';
import {
  loadServices,
  saveServices,
  isDemoMode,
  setDemoMode as persistDemoMode,
  clearAll,
} from '../utils/storage';
import { buildDemoServices } from '../data/demoSeed';
import { makeId } from '../utils/id';
import { nextRelevantDate } from '../utils/service';
import { toISO } from '../utils/date';

interface ServicesContextValue {
  services: Service[];
  loading: boolean;
  demoMode: boolean;
  addService: (service: Omit<Service, 'id' | 'createdAt'>) => Service;
  updateService: (id: string, patch: Partial<Service>) => void;
  deleteService: (id: string) => void;
  getService: (id: string) => Service | undefined;
  keepService: (id: string) => void;
  flagForReview: (id: string) => void;
  clearDemoData: () => void;
}

const ServicesContext = createContext<ServicesContextValue | null>(null);

export function ServicesProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(false);

  // Initial load with a brief simulated fetch for a real-service feel.
  useEffect(() => {
    const timer = setTimeout(() => {
      const stored = loadServices();
      if (stored === null) {
        // Brand-new user -> seed demo data.
        const demo = buildDemoServices();
        setServices(demo);
        setDemoMode(true);
        persistDemoMode(true);
        saveServices(demo);
      } else {
        setServices(stored);
        setDemoMode(isDemoMode());
      }
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // The instant a user mutates data, it becomes their own data.
  const exitDemo = useCallback(() => {
    setDemoMode((prev) => {
      if (prev) persistDemoMode(false);
      return false;
    });
  }, []);

  const addService = useCallback(
    (service: Omit<Service, 'id' | 'createdAt'>) => {
      const full: Service = {
        ...service,
        id: makeId(),
        createdAt: new Date().toISOString(),
      };
      setServices((prev) => {
        const next = [full, ...prev];
        saveServices(next);
        return next;
      });
      exitDemo();
      return full;
    },
    [exitDemo],
  );

  const updateService = useCallback(
    (id: string, patch: Partial<Service>) => {
      setServices((prev) => {
        const next = prev.map((s) => (s.id === id ? { ...s, ...patch } : s));
        saveServices(next);
        return next;
      });
      exitDemo();
    },
    [exitDemo],
  );

  const deleteService = useCallback(
    (id: string) => {
      setServices((prev) => {
        const next = prev.filter((s) => s.id !== id);
        saveServices(next);
        return next;
      });
      exitDemo();
    },
    [exitDemo],
  );

  const getService = useCallback(
    (id: string) => services.find((s) => s.id === id),
    [services],
  );

  const keepService = useCallback(
    (id: string) => {
      const svc = services.find((s) => s.id === id);
      if (!svc) return;
      // Only confirm THIS upcoming occurrence — next cycle's charge will
      // resurface in 오늘 확인해요 on its own.
      updateService(id, {
        keepConfirmedFor: toISO(nextRelevantDate(svc)),
        flaggedForReview: false,
      });
    },
    [services, updateService],
  );

  const flagForReview = useCallback(
    (id: string) => {
      updateService(id, { flaggedForReview: true, keepConfirmedFor: undefined });
    },
    [updateService],
  );

  const clearDemoData = useCallback(() => {
    clearAll();
    setServices([]);
    setDemoMode(false);
  }, []);

  const value = useMemo<ServicesContextValue>(
    () => ({
      services,
      loading,
      demoMode,
      addService,
      updateService,
      deleteService,
      getService,
      keepService,
      flagForReview,
      clearDemoData,
    }),
    [
      services,
      loading,
      demoMode,
      addService,
      updateService,
      deleteService,
      getService,
      keepService,
      flagForReview,
      clearDemoData,
    ],
  );

  return (
    <ServicesContext.Provider value={value}>
      {children}
    </ServicesContext.Provider>
  );
}

export function useServices(): ServicesContextValue {
  const ctx = useContext(ServicesContext);
  if (!ctx) throw new Error('useServices must be used within ServicesProvider');
  return ctx;
}
