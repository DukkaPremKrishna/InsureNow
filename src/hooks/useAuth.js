import { useState, useCallback } from 'react';
import { getSession, logoutUser } from '../utils/auth';

export function useAuth() {
  const [session, setSession] = useState(() => getSession());

  const refresh = useCallback(() => setSession(getSession()), []);

  const logout = useCallback(() => {
    logoutUser();
    setSession(null);
  }, []);

  return { session, refresh, logout };
}
