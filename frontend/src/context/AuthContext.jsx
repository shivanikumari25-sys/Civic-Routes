
import { useEffect, useState } from "react";
import AuthContext from "./AuthContextStore";
import api from "../services/api";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("civic_user")
      );
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(
    () => Boolean(localStorage.getItem("civic_token"))
  );

  useEffect(() => {
    const token = localStorage.getItem("civic_token");

    if (!token) return;

    let active = true;

    const verifyUser = async () => {
      try {
        const response = await api.get("/auth/me");

        const currentUser =
          response.data.user || response.data.data?.user;

        if (active && currentUser) {
          setUser(currentUser);
          localStorage.setItem(
            "civic_user",
            JSON.stringify(currentUser)
          );
        }
      } catch (error) {
        console.error("Authentication error:", error);

        if (active) {
          setUser(null);
          localStorage.removeItem("civic_token");
          localStorage.removeItem("civic_user");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    verifyUser();

    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials) => {
    const response = await api.post(
      "/auth/login",
      credentials
    );

    const token =
      response.data.token || response.data.data?.token;

    const loggedInUser =
      response.data.user || response.data.data?.user;

    if (!token || !loggedInUser) {
      throw new Error("Invalid login response");
    }

    localStorage.setItem("civic_token", token);
    localStorage.setItem(
      "civic_user",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    return loggedInUser;
  };

  const register = async (userData) => {
    const response = await api.post(
      "/auth/register",
      userData
    );

    const token =
      response.data.token || response.data.data?.token;

    const registeredUser =
      response.data.user || response.data.data?.user;

    if (token && registeredUser) {
      localStorage.setItem("civic_token", token);
      localStorage.setItem(
        "civic_user",
        JSON.stringify(registeredUser)
      );

      setUser(registeredUser);
    }

    return response.data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("civic_token");
    localStorage.removeItem("civic_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
