import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // 1. SAFELY Initialize User from Local Storage
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      // Check if it exists and is not the string "undefined"
      if (savedUser && savedUser !== "undefined") {
        return JSON.parse(savedUser);
      }
      return null;
    } catch (error) {
      console.error("Error parsing user data:", error);
      localStorage.removeItem("user"); // Clean up bad data
      return null;
    }
  });

  // 2. SAFELY Initialize Token
  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  // 3. Sync Axios Headers whenever token changes
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  }, [token]);

  // Login Function
  const login = async (email, password) => {
    const { data } = await axios.post("http://localhost:5000/api/auth/login", { email, password });
    setUser(data);
    setToken(data.token);
    localStorage.setItem("user", JSON.stringify(data));
    localStorage.setItem("token", data.token);
  };

  // Register Function
  const register = async (name, email, password) => {
    const { data } = await axios.post("http://localhost:5000/api/auth/register", { name, email, password });
    setUser(data);
    setToken(data.token);
    localStorage.setItem("user", JSON.stringify(data));
    localStorage.setItem("token", data.token);
  };

  // Logout Function
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/login"; // Force redirect
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};