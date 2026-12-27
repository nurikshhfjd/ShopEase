import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
const USERS_KEY = "shop-accounts";
const defaultUser = { role: "Покупатель" };

function makeAvatar(name) {
  return name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();
}

function normalizeEmail(email = "") {
  return email.trim().toLowerCase();
}

function readAccounts() {
  try {
    const accounts = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    return Array.isArray(accounts) ? accounts : [];
  } catch {
    localStorage.removeItem(USERS_KEY);
    return [];
  }
}

function readSavedUser() {
  const savedUser = localStorage.getItem("shop-user") || sessionStorage.getItem("shop-user");
  if (!savedUser) return null;

  try {
    const user = JSON.parse(savedUser);
    const account = readAccounts().find((item) => normalizeEmail(item.email) === normalizeEmail(user.email));
    if (account) return { ...account, password: undefined };
  } catch {
    // Invalid sessions are removed below.
  }

  localStorage.removeItem("shop-user");
  sessionStorage.removeItem("shop-user");
  return null;
}

function publicUser(account) {
  const user = { ...account };
  delete user.password;
  return { ...user, avatar: user.avatar || makeAvatar(user.name) };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setUser(readSavedUser());
      setIsLoading(false);
    }, 350);
    return () => clearTimeout(timer);
  }, []);

  function persistSession(account, remember) {
    const sessionUser = publicUser(account);
    localStorage.removeItem("shop-user");
    sessionStorage.removeItem("shop-user");
    (remember ? localStorage : sessionStorage).setItem("shop-user", JSON.stringify(sessionUser));
    setUser(sessionUser);
  }

  function register(userData, options = {}) {
    const accounts = readAccounts();
    const email = normalizeEmail(userData.email);
    if (accounts.some((account) => normalizeEmail(account.email) === email)) {
      return { success: false, error: "Аккаунт с таким email уже зарегистрирован." };
    }

    const name = userData.name?.trim() || email.split("@")[0];
    const account = { ...defaultUser, ...userData, email, name, avatar: makeAvatar(name) };
    localStorage.setItem(USERS_KEY, JSON.stringify([...accounts, account]));
    persistSession(account, options.remember !== false);
    return { success: true };
  }

  function login(credentials, options = {}) {
    if (!credentials?.email || !credentials?.password) {
      return { success: false, error: "Введите email и пароль." };
    }
    const account = readAccounts().find((item) => normalizeEmail(item.email) === normalizeEmail(credentials.email));
    if (!account || account.password !== credentials.password) {
      return { success: false, error: "Аккаунт с таким email не зарегистрирован или пароль неверный." };
    }
    const requestedRole = credentials.role;
    if (requestedRole && requestedRole !== account.role) {
      return { success: false, error: "Выберите тип аккаунта, указанный при регистрации." };
    }
    persistSession(account, options.remember !== false);
    return { success: true };
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("shop-user");
    sessionStorage.removeItem("shop-user");
  }

  const authValue = { user, isAuthenticated: Boolean(user), isLoading, login, register, logout };
  return <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth должен использоваться внутри AuthProvider");
  return context;
}
