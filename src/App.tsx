import { useState, useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import PuzzleGenerator from "./pages/PuzzleGenerator";
import CreateStory from "./pages/CreateStory";
import ImageGenerator from "./pages/ImageGenerator";
import ImageToPuzzle from "./pages/ImageToPuzzle";
import VideoGenerator from "./pages/VideoGenerator";
import TextToSpeech from "./pages/TextToSpeech";
import Profile from "./pages/Profile";
import Projects from "./pages/Projects";

/**
 * GrifosAI App Component
 *
 * Main application component with mock authentication.
 * Login state persists in localStorage for development.
 */

interface User {
  name: string;
  avatar?: string;
  plan?: string;
}

// Mock user data - can be customized for testing
const MOCK_USER: User = {
  name: "John Doe",
  avatar: undefined, // You can add a URL here for testing: "https://i.pravatar.cc/150?img=1"
  plan: "Grifos-Lite",
};

const AUTH_STORAGE_KEY = "grifosai_mock_auth";
const ROUTE_STORAGE_KEY = "grifosai_current_route";

function App() {
  // Initialize state from localStorage if available
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    return stored ? JSON.parse(stored).isLoggedIn : false;
  });

  const [user, setUser] = useState<User | undefined>(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    return stored ? JSON.parse(stored).user : undefined;
  });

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

  // Persist auth state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({
        isLoggedIn,
        user,
      })
    );
  }, [isLoggedIn, user]);

  // Persist current route to localStorage and update browser URL
  useEffect(() => {
    localStorage.setItem(ROUTE_STORAGE_KEY, currentPath);
    // Update browser URL without page reload
    if (window.location.pathname !== currentPath) {
      window.history.pushState({}, "", currentPath);
    }
  }, [currentPath]);

  /**
   * Mock login handler
   * Sets the user as logged in with mock user data
   */
  const handleLogin = () => {
    setIsLoggedIn(true);
    setUser(MOCK_USER);
  };

  /**
   * Mock logout handler
   * Clears the user and sets logged in state to false
   */
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(undefined);
    localStorage.removeItem(AUTH_STORAGE_KEY);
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
  switch (currentPath) {
    case "/puzzle":
      return <PuzzleGenerator {...commonProps} />;
    case "/story":
      return <CreateStory {...commonProps} />;
    case "/image":
      return <ImageGenerator {...commonProps} />;
    case "/image-to-puzzle":
      return <ImageToPuzzle {...commonProps} />;
    case "/video":
      return <VideoGenerator {...commonProps} />;
    case "/tts":
      return <TextToSpeech {...commonProps} />;
    case "/profile":
      return <Profile {...commonProps} />;
    case "/projects":
      return <Projects {...commonProps} />;
    case "/":
    default:
      return <Dashboard {...commonProps} />;
  }
}

export default App;
