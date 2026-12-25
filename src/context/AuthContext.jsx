import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { KEYS, getItem, setItem, removeItem } from '../utils/storage';
import { sha256Hex } from '../utils/hash';
import { createToken, verifyToken } from '../utils/jwt';

const AuthContext = createContext(null);

const normalizeEmail = (email) => email.trim().toLowerCase();

function getUsers() {
  const users = getItem(KEYS.users, []);
  return Array.isArray(users) ? users : [];
}

function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Verify any saved token on app load. Invalid or expired tokens are removed.
  useEffect(() => {
    let active = true;
    (async () => {
      const token = getItem(KEYS.token);
      const claims = token ? await verifyToken(token) : null;
      if (token && !claims) removeItem(KEYS.token);
      if (active) {
        setUser(claims ? { id: claims.sub, name: claims.name, email: claims.email } : null);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const startSession = useCallback(async (account) => {
    const token = await createToken(account);
    setItem(KEYS.token, token);
    setUser({ id: account.id, name: account.name, email: account.email });
  }, []);

  // Creates an account, then signs the new user in.
  const signin = useCallback(
    async ({ name, email, password }) => {
      const cleanEmail = normalizeEmail(email);
      const users = getUsers();
      if (users.some((u) => u.email === cleanEmail)) {
        throw new Error('An account with this email already exists.');
      }
      const account = {
        id: createId(),
        name: name.trim(),
        email: cleanEmail,
        passwordHash: await sha256Hex(password),
      };
      setItem(KEYS.users, [...users, account]);
      await startSession(account);
    },
    [startSession]
  );

  const login = useCallback(
    async (email, password) => {
      const account = getUsers().find((u) => u.email === normalizeEmail(email));
      const passwordHash = await sha256Hex(password);
      if (!account || account.passwordHash !== passwordHash) {
        throw new Error('Invalid email or password.');
      }
      await startSession(account);
    },
    [startSession]
  );

  // Removes only the token. Users and cards stay in localStorage.
  const logout = useCallback(() => {
    removeItem(KEYS.token);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      signin,
      logout,
    }),
    [user, loading, login, signin, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
