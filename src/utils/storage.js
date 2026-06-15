import { activities, photos, potentials, programs, videos, villageProfile } from '../data/dummyData';

const defaults = {
  activities,
  photos,
  videos,
  programs,
  potentials,
  profile: villageProfile,
};

export function readCollection(key) {
  const stored = localStorage.getItem(`kkn-${key}`);
  if (!stored) return defaults[key] ?? [];
  try {
    const parsed = JSON.parse(stored);
    if (key === 'profile' && parsed?.name?.includes('Digital')) {
      return defaults.profile;
    }
    return parsed;
  } catch {
    return defaults[key] ?? [];
  }
}

export function saveCollection(key, value) {
  localStorage.setItem(`kkn-${key}`, JSON.stringify(value));
}

export function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}`;
}
