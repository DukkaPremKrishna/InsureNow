import { useState, useEffect } from 'react';

const parseHash = () => {
  const raw  = window.location.hash.replace('#', '') || '/';
  const [path] = raw.split('?');
  return path;
};

export const navigate = (path) => {
  window.location.hash = path;
};

export function useRouter() {
  const [path, setPath] = useState(parseHash);

  useEffect(() => {
    const handler = () => setPath(parseHash());
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  return { path };
}
