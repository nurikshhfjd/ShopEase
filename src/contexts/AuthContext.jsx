import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
const defaultUser = { name: "Алия Сейтова", role: "Покупатель", avatar: "АС" };

function makeAvatar(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function readSavedUser() {
  const savedUser = localStorage.getItem("shop-user") || sessionStorage.getItem("shop-user");
  if (!savedUser) return null;

  try {
    return JSON.parse(savedUser);
  } catch {
    localStorage.removeItem("shop-user");
    sessionStorage.removeItem("shop-user");
    return null;
  }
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

  function login(userData = defaultUser, options = {}) {
    const remember = options.remember !== false;
    const name = userData.name || userData.email?.split("@")[0] || defaultUser.name;
    const newUser = {
      ...defaultUser,
      ...userData,
      name,
      avatar: userData.avatar || makeAvatar(name),
    };

    setUser(newUser);
    localStorage.removeItem("shop-user");
    sessionStorage.removeItem("shop-user");

    const storage = remember ? localStorage : sessionStorage;
    storage.setItem("shop-user", JSON.stringify(newUser));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("shop-user");
    sessionStorage.removeItem("shop-user");
  }

  const authValue = {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth должен использоваться внутри AuthProvider");
  }

  return context;
}
