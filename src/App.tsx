import { useState, useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import PuzzleGenerator from "./pages/PuzzleGenerator";
import CreateStory from "./pages/CreateStory";
import { LoginModal } from "./components/ui";
import {
  getAccessToken,
  getUserData,
  logout as apiLogout,
} from "./services/api";

/**
 * GrifosAI App Component
 *
 * Main application component with JWT authentication.
 * Login state persists in localStorage.
 */

interface User {
  name: string;
  avatar?: string;
  plan?: string;
}

const ROUTE_STORAGE_KEY = "grifosai_current_route";

function App() {
  // Initialize state from stored token and user data
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const token = getAccessToken();
    const userData = getUserData();
    return !!(token && userData);
  });

  const [user, setUser] = useState<User | undefined>(() => {
    const userData = getUserData();
    if (userData) {
      return {
        name: userData.username,
        plan: userData.tier,
      };
    }
    return undefined;
  });

  const [showLoginModal, setShowLoginModal] = useState(false);

  // Initialize current route from browser URL or localStorage or default to "/"
  const [currentPath, setCurrentPath] = useState<string>(() => {
    // First, try to get from browser URL
    if (typeof window !== "undefined") {
      const path = window.location.pathname;
      if (path !== "/" && path !== "") {
        return path;
      }
    }
    // Fallback to localStorage
    const stored = localStorage.getItem(ROUTE_STORAGE_KEY);
    return stored || "/";
  });

  // Sync with browser URL on mount and handle browser navigation
  useEffect(() => {
    // Handle browser back/forward buttons
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentPath(path);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Update user state when auth state changes
  useEffect(() => {
    const userData = getUserData();
    if (userData && isLoggedIn) {
      setUser({
        name: userData.username,
        plan: userData.tier,
      });
    } else if (!isLoggedIn) {
      setUser(undefined);
    }
  }, [isLoggedIn]);

  // Persist current route to localStorage and update browser URL
  useEffect(() => {
    localStorage.setItem(ROUTE_STORAGE_KEY, currentPath);
    // Update browser URL without page reload
    if (window.location.pathname !== currentPath) {
      window.history.pushState({}, "", currentPath);
    }
  }, [currentPath]);

  /**
   * Login handler - opens login modal
   */
  const handleLogin = () => {
    setShowLoginModal(true);
  };

  /**
   * Handle successful login
   */
  const handleLoginSuccess = (email: string, username: string) => {
    const userData = getUserData();
    if (userData) {
      setIsLoggedIn(true);
      setUser({
        name: userData.username,
        plan: userData.tier,
      });
    }
    setShowLoginModal(false);
  };

  /**
   * Handle login error
   */
  const handleLoginError = (error: string) => {
    // Error is already displayed in the modal
    console.error("Login error:", error);
  };

  /**
   * Logout handler
   * Clears token and user data
   */
  const handleLogout = () => {
    apiLogout();
    setIsLoggedIn(false);
    setUser(undefined);
  };

  /**
   * Navigation handler
   * Updates the current route to navigate between pages
   */
  const handleNavigate = (path: string) => {
    setCurrentPath(path);
  };

  // Common props for all pages
  const commonProps = {
    isLoggedIn,
    user,
    onLogin: handleLogin,
    onLogout: handleLogout,
    onNavigate: handleNavigate,
    currentPath,
  };

  // Render the appropriate page based on current path
  return (
    <>
      {showLoginModal && (
        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={handleLoginSuccess}
          onLoginError={handleLoginError}
        />
      )}
      {(() => {
        switch (currentPath) {
          case "/puzzle":
            return <PuzzleGenerator {...commonProps} />;
          case "/story":
            return <CreateStory {...commonProps} />;
          case "/":
          default:
            return <Dashboard {...commonProps} />;
        }
      })()}
    </>
  );
}

export default App;
