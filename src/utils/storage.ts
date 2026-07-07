import type { Service } from '../types';

const SERVICES_KEY = 'fin_services';
const DEMO_KEY = 'fin_demo_mode';

export function loadServices(): Service[] | null {
  try {
    const raw = localStorage.getItem(SERVICES_KEY);
    if (raw === null) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed as Service[];
  } catch {
    return null;
  }
}

export function saveServices(services: Service[]): void {
  try {
    localStorage.setItem(SERVICES_KEY, JSON.stringify(services));
  } catch {
    // ignore quota / privacy-mode errors
  }
}

export function isDemoMode(): boolean {
  return localStorage.getItem(DEMO_KEY) === 'true';
}

export function setDemoMode(on: boolean): void {
  try {
    if (on) localStorage.setItem(DEMO_KEY, 'true');
    else localStorage.removeItem(DEMO_KEY);
  } catch {
    // ignore
  }
}

export function clearAll(): void {
  try {
    localStorage.removeItem(SERVICES_KEY);
    localStorage.removeItem(DEMO_KEY);
  } catch {
    // ignore
  }
}
