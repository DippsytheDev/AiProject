import React, { useState, useCallback, useRef } from "react";
import { Sidebar, Navbar } from "../components/organisms";
import { Button, Card, Badge, Input } from "../components/ui";
import { generateTopic } from "../services/api";

// Local icon imports
import scienceIcon from "../assets/icons/science.svg";
import artsIcon from "../assets/icons/arts.svg";
import foodIcon from "../assets/icons/food.svg";
import sportsIcon from "../assets/icons/sports.svg";
import natureIcon from "../assets/icons/nature.svg";
import cultureIcon from "../assets/icons/culture.svg";
import travelIcon from "../assets/icons/travel.svg";
import technologyIcon from "../assets/icons/technology.svg";
import historyIcon from "../assets/icons/history.svg";
import puzzleIcon from "../assets/icons/puzzle.svg";
import aiIcon from "../assets/icons/ai-icon.svg";
import closeIcon from "../assets/icons/close.svg";
import progressBarIcon from "../assets/icons/progress-bar.svg";
import loadingSpinnerIcon from "../assets/icons/loading-spinner.svg";
import refreshIcon from "../assets/icons/refresh.svg";
import lightningIcon from "../assets/icons/lightning.svg";
import downloadIcon from "../assets/icons/download.svg";
import moreOptionsIcon from "../assets/icons/more-options.svg";
import errorIcon from "../assets/icons/error-icon.svg";
import imagePlaceholderIcon from "../assets/icons/image-placeholder.svg";

/**
 * PuzzleGenerator Component
 *
 * Main puzzle generator page for creating 4-picture puzzles with AI.
 * Supports both desktop and mobile layouts.
 */

export interface PuzzleGeneratorProps {
  /**
   * Whether the user is logged in
   * @default false
   */
  isLoggedIn?: boolean;

  /**
   * User information (if logged in)
   */
  user?: {
    name: string;
    avatar?: string;
    plan?: string;
  };

  /**
   * Login handler
   */
  onLogin?: () => void;

  /**
   * Logout handler
   */
  onLogout?: () => void;

  /**
   * Navigation handler
   */
  onNavigate?: (path: string) => void;

  /**
   * Current path/route for active navigation highlighting
   */
  currentPath?: string;
}

// Local icon paths
const iconUrls = {
  // Category icons
  science: scienceIcon,
  arts: artsIcon,
  food: foodIcon,
  sports: sportsIcon,
  nature: natureIcon,
  culture: cultureIcon,
  travel: travelIcon,
  technology: technologyIcon,
  history: historyIcon,
  puzzle: puzzleIcon,
  aiIcon: aiIcon,
  close: closeIcon,
  progressBar: progressBarIcon,
  loadingSpinner: loadingSpinnerIcon,
  refresh: refreshIcon,
  lightning: lightningIcon,
  download: downloadIcon,
  moreOptions: moreOptionsIcon,
  error: errorIcon,
  imagePlaceholder: imagePlaceholderIcon,
};

// Category data
const categories = [
  { id: "science", label: "Science", icon: iconUrls.science },
  { id: "arts", label: "Arts", icon: iconUrls.arts },
  { id: "food", label: "Food", icon: iconUrls.food },
  { id: "sports", label: "Sports", icon: iconUrls.sports },
  { id: "nature", label: "Nature", icon: iconUrls.nature },
  { id: "culture", label: "Culture", icon: iconUrls.culture },
  { id: "travel", label: "Travel", icon: iconUrls.travel },
  { id: "technology", label: "Technology", icon: iconUrls.technology },
  { id: "history", label: "History", icon: iconUrls.history },
];

// Theme data
const themes = [
  {
    id: "classic",
    label: "Classic",
    description: "Timeless, traditional look",
  },
  {
    id: "futuristic",
    label: "Futuristic",
    description: "Sci-Fi inspired visuals",
  },
  { id: "vintage", label: "Vintage", description: "Retro, nostalgic feel" },
  { id: "modern", label: "Modern", description: "Clean, contemporary style" },
  {
    id: "abstract",
    label: "Abstract",
    description: "Artistic Interpretations",
  },
];

// Difficulty data
const difficulties = [
  { id: "easy", label: "Easy", description: "Simple Hints" },
  { id: "medium", label: "Medium", description: "Moderate Challenge" },
  { id: "hard", label: "Hard", description: "Cryptic clues" },
];

const MenuIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);

const Logo = () => (
  <div className="flex items-center gap-1">
    <div className="w-5 h-5 rounded-full bg-primary-gradient-start"></div>
    <span className="text-base font-bold text-text-heading">Grifos</span>
    <span className="text-base font-bold text-primary-blue">AI</span>
  </div>
);

const PuzzleGenerator: React.FC<PuzzleGeneratorProps> = ({
  user,
  onLogin,
  onLogout,
  onNavigate,
  currentPath = "/puzzle",
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<string>("technology");
  const [selectedTheme, setSelectedTheme] = useState<string>("futuristic");
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<string>("medium");
  const [customPrompt, setCustomPrompt] = useState<string>("");
  const [excludedTopics, setExcludedTopics] = useState<string[]>([]);
  const [excludeInput, setExcludeInput] = useState<string>("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Generation state with proper TypeScript types
  type GenerationStatus = "idle" | "generating" | "success" | "error";

  type GeneratedPuzzle = {
    topic: string;
    hint: string;
    images: string[];
  };

  const [generationStatus, setGenerationStatus] =
    useState<GenerationStatus>("idle");
  // Note: generationProgress is tracked for potential future dynamic progress bar implementation
  // Currently using static progress bar image from Figma
  const [, setGenerationProgress] = useState<number>(0); // 0-3 (0=Generate Topic, 1=Create Image, 2=Building Puzzle, 3=Complete)
  const [generatedPuzzle, setGeneratedPuzzle] =
    useState<GeneratedPuzzle | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const timeoutRefs = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Computed state for backward compatibility
  const isGenerating = generationStatus === "generating";
  const isSuccess = generationStatus === "success";
  const isError = generationStatus === "error";

  // Memoized handlers with useCallback for performance
  const handleAddExcludeTopic = useCallback(() => {
    const trimmed = excludeInput.trim();
    if (trimmed && !excludedTopics.includes(trimmed)) {
      setExcludedTopics((prev) => [...prev, trimmed]);
      setExcludeInput("");
    }
  }, [excludeInput, excludedTopics]);

  const handleRemoveExcludeTopic = useCallback((topic: string) => {
    setExcludedTopics((prev) => prev.filter((t) => t !== topic));
  }, []);

  // Cleanup function for timeouts
  const cleanupTimeouts = useCallback(() => {
    timeoutRefs.current.forEach((timeout) => clearTimeout(timeout));
    timeoutRefs.current = [];
  }, []);

  const handleGenerate = useCallback(async () => {
    // Cleanup any existing timeouts
    cleanupTimeouts();

    // Reset state
    setGenerationStatus("generating");
    setGenerationProgress(0);
    setGeneratedPuzzle(null);
    setErrorMessage("");

    // Simulate progress steps for UI feedback
    const progressSteps = [
      { step: 0, delay: 500 }, // Generate Topic
      { step: 1, delay: 1000 }, // Create Image
      { step: 2, delay: 1000 }, // Building Puzzle
      { step: 3, delay: 200 }, // Complete
    ];

    let currentStep = 0;
    const runProgress = () => {
      if (currentStep < progressSteps.length) {
        const { step, delay } = progressSteps[currentStep];
        const timeout = setTimeout(() => {
          setGenerationProgress(step);
          currentStep++;
          if (currentStep < progressSteps.length) {
            runProgress();
          }
        }, delay);
        timeoutRefs.current.push(timeout);
      }
    };

    // Start progress animation
    runProgress();

    try {
      // Prepare API request
      const request = {
        category: selectedCategory,
        theme: selectedTheme,
        difficulty: selectedDifficulty,
        exclude_topics: excludedTopics.length > 0 ? excludedTopics : undefined,
        custom_prompt: customPrompt.trim() || undefined,
        generate_image: true,
      };

      // Call the API
      const response = await generateTopic(request);

      // Update progress to complete
      setGenerationProgress(3);

      // Set the generated puzzle
      // Use images from API response if available, otherwise use placeholders
      setGeneratedPuzzle({
        topic: response.topic,
        hint: response.hint,
        images:
          response.images && response.images.length > 0
            ? response.images
            : [
                imagePlaceholderIcon,
                imagePlaceholderIcon,
                imagePlaceholderIcon,
                imagePlaceholderIcon,
              ],
      });

      setGenerationStatus("success");
    } catch (error) {
      // Stop progress animation
      cleanupTimeouts();

      // Handle error
      setGenerationStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "An error occurred while generating the puzzle. Please try again."
      );

      // Optionally set partial puzzle data if available
      setGeneratedPuzzle(null);
    }
  }, [
    cleanupTimeouts,
    selectedCategory,
    selectedTheme,
    selectedDifficulty,
    excludedTopics,
    customPrompt,
  ]);

  const handleRegenerate = useCallback(() => {
    handleGenerate();
  }, [handleGenerate]);

  /**
   * Download a single image
   */
  const handleDownloadImage = useCallback(
    async (imageUrl: string, index: number) => {
      try {
        // Check if it's a placeholder icon (local asset)
        if (imageUrl === imagePlaceholderIcon || !imageUrl.startsWith("http")) {
          console.warn("Cannot download placeholder image");
          return;
        }

        // Import getAccessToken
        const { getAccessToken } = await import("../services/api");
        const token = getAccessToken();
        
        const headers: HeadersInit = {};
        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }

        const response = await fetch(imageUrl, { headers });
        if (!response.ok) {
          throw new Error("Failed to fetch image");
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        const topicName = generatedPuzzle?.topic
          ? generatedPuzzle.topic.replace(/\s+/g, "-").toLowerCase()
          : "puzzle";
        link.download = `puzzle-image-${index + 1}-${topicName}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Error downloading image:", error);
        // Fallback: try direct download link
        try {
          const link = document.createElement("a");
          link.href = imageUrl;
          link.download = `puzzle-image-${index + 1}.png`;
          link.target = "_blank";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } catch (fallbackError) {
          console.error("Fallback download also failed:", fallbackError);
        }
      }
    },
    [generatedPuzzle, imagePlaceholderIcon]
  );

  /**
   * Download all images as a zip or individually
   */
  const handleDownloadAll = useCallback(async () => {
    if (!generatedPuzzle || !generatedPuzzle.images) {
      return;
    }

    // Download each image individually
    for (let i = 0; i < generatedPuzzle.images.length; i++) {
      const imageUrl = generatedPuzzle.images[i];
      // Add small delay between downloads to avoid browser blocking
      if (i > 0) {
        await new Promise((resolve) => setTimeout(resolve, 300));
      }
      await handleDownloadImage(imageUrl, i);
    }
  }, [generatedPuzzle, handleDownloadImage]);

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      cleanupTimeouts();
    };
  }, [cleanupTimeouts]);

  // Icon components for navigation (matching Dashboard)
  const PuzzleIcon = () => (
    <img src={iconUrls.puzzle} alt="Puzzle" className="w-4 h-4" />
  );
  const BookIcon = () => (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
      />
    </svg>
  );
  const ImageIcon = () => (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  );
  const VideoIcon = () => (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
      />
    </svg>
  );
  const MicrophoneIcon = () => (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
      />
    </svg>
  );

  // Navigation items (matching Dashboard)
  const navItems = [
    { id: "home", label: "Home", path: "/", icon: <PuzzleIcon /> },
    {
      id: "puzzle",
      label: "Puzzle Generator",
      path: "/puzzle",
      icon: <PuzzleIcon />,
    },
    { id: "story", label: "Create Story", path: "/story", icon: <BookIcon /> },
    {
      id: "image-to-puzzle",
      label: "Image-to-Puzzle",
      path: "/image-to-puzzle",
      icon: <PuzzleIcon />,
    },
    {
      id: "video",
      label: "Video Generator",
      path: "/video",
      icon: <VideoIcon />,
    },
    {
      id: "image",
      label: "Image Generator",
      path: "/image",
      icon: <ImageIcon />,
    },
    {
      id: "tts",
      label: "Text-to-Speech",
      path: "/tts",
      icon: <MicrophoneIcon />,
    },
  ];

  // Secondary navigation items (matching Dashboard)
  const HistoryIcon = () => (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
  const ProjectsIcon = () => (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
      />
    </svg>
  );
  const ProfileIcon = () => (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  );
  const SettingsIcon = () => (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );

  const secondaryNavItems = [
    {
      id: "recent-history",
      label: "Recent History",
      path: "/history",
      icon: <HistoryIcon />,
      collapsible: true,
    },
    {
      id: "all-projects",
      label: "All Projects",
      path: "/projects",
      icon: <ProjectsIcon />,
      collapsible: true,
    },
    {
      id: "profile",
      label: "Profile",
      path: "/profile",
      icon: <ProfileIcon />,
      collapsible: false,
    },
    {
      id: "settings",
      label: "Settings and Privacy",
      path: "/settings",
      icon: <SettingsIcon />,
      collapsible: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Sidebar - Desktop */}
      <div className="hidden lg:block">
        <Sidebar
          logo={<Logo />}
          navItems={navItems}
          secondaryNavItems={secondaryNavItems}
          user={
            user
              ? {
                  name: user.name,
                  avatar: user.avatar,
                  plan: user.plan || "Free",
                }
              : undefined
          }
          activePath={currentPath}
          onNavigate={onNavigate}
          onLogout={onLogout}
          onUpgrade={() => onNavigate?.("/upgrade")}
          onLogin={onLogin}
          plan={
            !user
              ? { name: "Grifos-Lite", dailyLimit: { current: 5, max: 10 } }
              : undefined
          }
        />
      </div>

      {/* Navbar */}
      <Navbar
        menuIcon={<MenuIcon />}
        logo={<Logo />}
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        user={
          user
            ? { name: user.name, avatar: user.avatar, plan: user.plan }
            : undefined
        }
        onLogin={onLogin}
        onProfileClick={() => onNavigate?.("/profile")}
        searchPlaceholder={user ? "Search..." : undefined}
      />

      {/* Main Content */}
      <div className="lg:ml-64 pt-14 lg:pt-16">
        <div className="px-5 pt-6 lg:px-8 lg:pt-6 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-5 lg:mb-6">
            <div className="flex items-center justify-between mb-1">
              <h1 className="text-xl font-bold text-text-heading leading-normal lg:text-2xl">
                Create Puzzle
              </h1>
              {/* Mobile: Collapse button */}
              <button className="lg:hidden w-6 h-6 flex items-center justify-center">
                <svg
                  className="w-6 h-6 rotate-90"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            </div>
            <p className="text-sm text-text-secondary leading-normal lg:text-base">
              Create engaging 4-picture puzzles with AI generated topics and
              hints
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Column - Form */}
            <div className="flex-1 space-y-5 lg:space-y-6">
              {/* Select Category */}
              <div className="space-y-3 lg:space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-text-heading leading-normal lg:text-lg lg:font-bold">
                    Select Category
                  </h2>
                  {/* Mobile: Collapse button */}
                  <button className="lg:hidden w-5 h-5 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 rotate-90"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      disabled={isGenerating}
                      className={`
                        flex items-center gap-2 px-4 py-2 rounded-full
                        border transition-all
                        ${isGenerating ? "opacity-50 cursor-not-allowed" : ""}
                        ${
                          selectedCategory === category.id
                            ? "bg-[#FCFCFC] border-[#0055FF] text-text-heading"
                            : "bg-white border-[#E6E6E6] text-text-secondary"
                        }
                      `}
                    >
                      <img
                        src={category.icon}
                        alt={category.label}
                        className="w-5 h-5 flex-shrink-0"
                      />
                      <span
                        className={`text-sm ${
                          selectedCategory === category.id
                            ? "font-medium"
                            : "font-normal"
                        }`}
                      >
                        {category.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Image Theme */}
              <div className="space-y-3 lg:space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-text-heading leading-normal lg:text-lg lg:font-bold">
                    Select Image Theme
                  </h2>
                  {/* Mobile: Collapse button */}
                  <button className="lg:hidden w-5 h-5 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 rotate-90"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {themes.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setSelectedTheme(theme.id)}
                      disabled={isGenerating}
                      className={`
                        flex flex-col gap-2 items-center justify-center
                        px-3 py-2 rounded-lg w-[124px] h-[96px] lg:w-[148px] lg:h-[112px]
                        border transition-all text-center
                        ${isGenerating ? "opacity-50 cursor-not-allowed" : ""}
                        ${
                          selectedTheme === theme.id
                            ? "bg-[#FCFCFC] border-[#0055FF] text-text-heading"
                            : "bg-white border-[#E6E6E6] text-text-secondary"
                        }
                      `}
                    >
                      <span
                        className={`text-sm lg:text-base ${
                          selectedTheme === theme.id
                            ? "font-medium"
                            : "font-medium"
                        }`}
                      >
                        {theme.label}
                      </span>
                      <span className="text-xs lg:text-sm font-normal leading-normal">
                        {theme.description}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Difficulty */}
              <div className="space-y-3 lg:space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-text-heading leading-normal lg:text-lg lg:font-bold">
                    Select Difficulty
                  </h2>
                  {/* Mobile: Collapse button */}
                  <button className="lg:hidden w-5 h-5 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 rotate-90"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {difficulties.map((difficulty) => (
                    <button
                      key={difficulty.id}
                      onClick={() => setSelectedDifficulty(difficulty.id)}
                      disabled={isGenerating}
                      className={`
                        flex flex-col gap-2 items-center justify-center
                        px-3 py-2 rounded-lg w-[124px] h-[96px] lg:flex-1 lg:min-w-[124px] lg:h-[88px]
                        border transition-all text-center
                        ${isGenerating ? "opacity-50 cursor-not-allowed" : ""}
                        ${
                          selectedDifficulty === difficulty.id
                            ? "bg-[#FCFCFC] border-[#0055FF] text-text-heading"
                            : "bg-white border-[#E6E6E6] text-text-secondary"
                        }
                      `}
                    >
                      <span
                        className={`text-sm lg:text-base ${
                          selectedDifficulty === difficulty.id
                            ? "font-medium"
                            : "font-medium"
                        }`}
                      >
                        {difficulty.label}
                      </span>
                      <span className="text-xs lg:text-sm font-normal leading-normal">
                        {difficulty.description}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Prompt */}
              <div className="space-y-3 lg:space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-text-heading leading-normal lg:text-lg lg:font-bold">
                    Custom Prompt (Optional)
                  </h2>
                  {/* Mobile: Collapse button */}
                  <button className="lg:hidden w-5 h-5 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 rotate-90"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                </div>
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="Enter a custom topic or let AI generate one."
                  disabled={isGenerating}
                  className={`w-full h-[120px] px-3 py-2 rounded-lg border border-[#E6E6E6] bg-white text-sm text-text-secondary placeholder:text-[#BFBFBF] focus:outline-none focus:ring-2 focus:ring-[#0055FF] focus:border-[#0055FF] resize-none ${
                    isGenerating ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                />
              </div>

              {/* Exclude Topic */}
              <div className="space-y-3 lg:space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-text-heading leading-normal lg:text-lg lg:font-bold">
                    Exclude Topic
                  </h2>
                  {/* Mobile: Collapse button */}
                  <button className="lg:hidden w-5 h-5 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 rotate-90"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                </div>
                <div className="flex gap-3">
                  <div className="flex-1 flex flex-wrap gap-2 items-center px-3 py-2 rounded-lg border border-[#E6E6E6] bg-white min-h-[40px]">
                    {excludedTopics.length === 0 ? (
                      <Input
                        type="text"
                        value={excludeInput}
                        onChange={(e) => setExcludeInput(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === "Enter") {
                            handleAddExcludeTopic();
                          }
                        }}
                        placeholder="Enter topic(s) to exclude"
                        disabled={isGenerating}
                        fullWidth
                        className="border-0 bg-transparent px-0 py-0 text-sm text-[#BFBFBF] placeholder:text-[#BFBFBF] focus:ring-0 focus:border-0"
                      />
                    ) : (
                      <>
                        {excludedTopics.map((topic, index) => (
                          <Badge
                            key={index}
                            variant="neutral"
                            size="sm"
                            className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2F2F2] border border-[#E6E6E6] text-[10px] font-normal text-text-heading"
                          >
                            <span>{topic}</span>
                            <button
                              onClick={() => handleRemoveExcludeTopic(topic)}
                              className="w-3 h-3 flex items-center justify-center ml-1 hover:opacity-70"
                              aria-label={`Remove ${topic}`}
                            >
                              <svg
                                className="w-3 h-3"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M6 18L18 6M6 6l12 12"
                                />
                              </svg>
                            </button>
                          </Badge>
                        ))}
                        <Input
                          type="text"
                          value={excludeInput}
                          onChange={(e) => setExcludeInput(e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === "Enter" && !isGenerating) {
                              handleAddExcludeTopic();
                            }
                          }}
                          placeholder="Enter topic(s) to exclude"
                          disabled={isGenerating}
                          fullWidth
                          className="flex-1 min-w-[120px] border-0 bg-transparent px-0 py-0 text-sm text-[#BFBFBF] placeholder:text-[#BFBFBF] focus:ring-0 focus:border-0"
                        />
                      </>
                    )}
                  </div>
                  <button
                    onClick={handleAddExcludeTopic}
                    disabled={isGenerating}
                    className={`px-3 py-2 rounded-lg border border-[#0055FF] bg-white text-sm font-semibold text-[#0055FF] min-w-[80px] h-[40px] flex items-center justify-center relative shadow-[inset_0px_-2px_4px_0px_rgba(30,30,30,0.12),inset_0px_2px_4px_0px_rgba(30,30,30,0.12)] ${
                      isGenerating ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column - Preview & Current Selections (Desktop Only) */}
            <div className="hidden lg:flex flex-col gap-4 w-[408px] flex-shrink-0">
              {/* Warning Banner (Loading State) */}
              {isGenerating && (
                <div className="bg-[#FFEEE5] border border-[rgba(255,100,17,0.5)] rounded-lg px-3.5 py-2">
                  <p className="text-sm text-[#FF6411] leading-normal">
                    Your Puzzle is currently being generated. Please do not
                    alter your selections to avoid termination.
                  </p>
                </div>
              )}

              {/* Error Banner */}
              {isError && (
                <div className="bg-[#FFE5E5] border-[1.5px] border-[rgba(240,0,0,0.5)] rounded-xl px-3.5 py-2.5 h-[80px]">
                  <div className="flex items-center gap-1 mb-1">
                    <img src={errorIcon} alt="Error" className="w-6 h-6" />
                    <p className="text-base font-semibold text-[#F00000]">
                      Your puzzle could not be generated!
                    </p>
                  </div>
                  <p className="text-sm text-text-secondary">
                    {errorMessage ||
                      "Hugging face encountered an error in the process."}
                  </p>
                </div>
              )}

              {/* Success Banner */}
              {isSuccess && (
                <div className="bg-[#E8FFE5] border-[1.5px] border-[rgba(21,178,0,0.5)] rounded-xl px-3.5 py-2.5">
                  <div className="flex items-center gap-1 mb-1">
                    <img
                      src={lightningIcon}
                      alt="Success"
                      className="w-7 h-7"
                    />
                    <p className="text-base font-semibold text-[#14B100]">
                      Your Puzzle was generated successfully
                    </p>
                  </div>
                  <p className="text-sm text-text-secondary text-center">
                    Generated with Hugging face in 4.5 seconds
                  </p>
                </div>
              )}

              {/* Generation Progress (Loading State) */}
              {isGenerating && (
                <div className="bg-white border-2 border-[#F2F2F2] rounded-xl p-3.5 h-[112px]">
                  <p className="text-sm font-semibold text-text-heading mb-3.5">
                    Generation Progress
                  </p>
                  <div className="relative h-9 mb-2">
                    <img
                      src={progressBarIcon}
                      alt="Progress"
                      className="w-full h-9"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-text-heading">
                    <span>Generate Topic</span>
                    <span>Create Image</span>
                    <span>Building Puzzle</span>
                    <span>Complete</span>
                  </div>
                </div>
              )}

              {/* Preview Card */}
              <Card
                variant="outlined"
                padding="none"
                className="border-2 border-[#F2F2F2] rounded-xl p-3.5"
              >
                <div
                  className={`border-[1.5px] border-[#0055FF] rounded-lg h-[408px] ${
                    isGenerating ? "bg-[#FCFCFC]" : "bg-white"
                  } flex flex-col items-center justify-center gap-2 relative overflow-hidden`}
                >
                  {isGenerating ? (
                    // Loading State
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-16 h-16 relative">
                        <img
                          src={loadingSpinnerIcon}
                          alt="Loading"
                          className="w-16 h-16 animate-spin"
                        />
                      </div>
                      <p className="text-base text-text-secondary text-center">
                        Generating Puzzle
                      </p>
                    </div>
                  ) : isError && generatedPuzzle ? (
                    // Error State - Placeholder with message
                    <div className="w-full h-full p-2 flex flex-col">
                      {/* Topic Bar */}
                      <div className="bg-[#F2F2F2] border border-[#E6E6E6] rounded px-2 py-1.5 flex items-center justify-between mb-2">
                        <p className="text-xs font-medium text-text-heading">
                          Topic: {generatedPuzzle.topic}
                        </p>
                        <button className="w-4 h-4 flex items-center justify-center">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                            />
                          </svg>
                        </button>
                      </div>

                      {/* Error Placeholder */}
                      <div className="bg-[#F2F2F2] rounded-lg flex-1 flex flex-col items-center justify-center relative">
                        <div className="flex flex-col items-center gap-1">
                          <img
                            src={imagePlaceholderIcon}
                            alt="Error placeholder"
                            className="w-20 h-20"
                          />
                          <p className="text-sm text-text-secondary text-center">
                            Please regenerate your puzzle.
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : isSuccess && generatedPuzzle ? (
                    // Success State - Puzzle Display
                    <div className="w-full h-full p-2 flex flex-col">
                      {/* Topic Bar */}
                      <div className="bg-[#F2F2F2] border border-[#E6E6E6] rounded px-2 py-1.5 flex items-center justify-between mb-2">
                        <p className="text-xs font-medium text-text-heading">
                          Topic: {generatedPuzzle.topic}
                        </p>
                        <button className="w-4 h-4 flex items-center justify-center">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                            />
                          </svg>
                        </button>
                      </div>

                      {/* Puzzle Images Grid */}
                      <div className="bg-[#E5EEFF] rounded-lg p-2 flex-1 flex flex-wrap gap-2 items-start justify-center relative">
                        {generatedPuzzle.images.map((image, index) => (
                          <div
                            key={index}
                            className="w-[160px] h-[160px] relative rounded overflow-hidden group"
                          >
                            <img
                              src={image}
                              alt={`Puzzle piece ${index + 1}`}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                // Fallback to placeholder if image fails to load
                                const target = e.target as HTMLImageElement;
                                target.src = imagePlaceholderIcon;
                              }}
                            />
                            {/* Download button overlay */}
                            {image !== imagePlaceholderIcon &&
                              image.startsWith("http") && (
                                <button
                                  onClick={() => handleDownloadImage(image, index)}
                                  className="absolute top-2 right-2 w-8 h-8 bg-black bg-opacity-60 hover:bg-opacity-70 active:bg-opacity-80 rounded-full flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity touch-manipulation"
                                  aria-label={`Download puzzle image ${index + 1}`}
                                  title="Download image"
                                >
                                  <img
                                    src={downloadIcon}
                                    alt="Download"
                                    className="w-4 h-4 filter invert"
                                  />
                                </button>
                              )}
                          </div>
                        ))}
                        {/* Hint Badge */}
                        <div className="absolute left-1/2 top-[156px] -translate-x-1/2 border border-[#0055FF] rounded px-4 py-2 bg-gradient-to-r from-[rgba(0,85,255,0.25)] to-[rgba(147,96,255,0.25)]">
                          <p className="text-xs font-medium text-text-heading text-center">
                            Hint: {generatedPuzzle.hint}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Default State
                    <div className="flex flex-col items-center justify-center gap-2">
                      <img
                        src={iconUrls.aiIcon}
                        alt="AI"
                        className="w-14 h-14"
                      />
                      <p className="text-base text-text-secondary text-center">
                        Your generated puzzle will appear here.
                      </p>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between mt-4">
                  {isGenerating ? (
                    <Button
                      variant="primary"
                      fullWidth
                      disabled
                      className="max-w-[328px]"
                    >
                      <img
                        src={refreshIcon}
                        alt="Generating"
                        className="w-5 h-5 mr-2"
                      />
                      Generating ...
                    </Button>
                  ) : isError ? (
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={handleRegenerate}
                      className="max-w-[328px]"
                    >
                      <img
                        src={refreshIcon}
                        alt="Regenerate"
                        className="w-5 h-5 mr-2"
                      />
                      Regenerate
                    </Button>
                  ) : isSuccess ? (
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={handleDownloadAll}
                      className="max-w-[328px]"
                    >
                      <img
                        src={downloadIcon}
                        alt="Download"
                        className="w-5 h-5 mr-2"
                      />
                      Download All
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={handleGenerate}
                      className="max-w-[328px]"
                    >
                      Generate
                    </Button>
                  )}
                  {(isGenerating || isError || isSuccess) && (
                    <button className="w-9 h-12 border-[1.5px] border-[#0055FF] rounded-lg flex items-center justify-center">
                      <img
                        src={moreOptionsIcon}
                        alt="More options"
                        className="w-2.5 h-5"
                      />
                    </button>
                  )}
                </div>
              </Card>

              {/* Current Selections Card */}
              <div className="bg-white border-2 border-[#F2F2F2] rounded-xl p-3.5">
                <h3 className="text-lg font-bold text-text-heading mb-3.5">
                  Current Selections
                </h3>
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Category</span>
                    <span className="text-text-heading">
                      {categories.find((c) => c.id === selectedCategory)?.label}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Theme</span>
                    <span className="text-text-heading">
                      {themes.find((t) => t.id === selectedTheme)?.label}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Difficulty</span>
                    <span className="text-text-heading">
                      {
                        difficulties.find((d) => d.id === selectedDifficulty)
                          ?.label
                      }
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Loading/Success/Error States */}
          <div className="lg:hidden mt-6 space-y-4">
            {/* Warning Banner (Loading State) */}
            {isGenerating && (
              <div className="bg-[#FFEEE5] border border-[rgba(255,100,17,0.5)] rounded-lg px-3.5 py-2">
                <p className="text-sm text-[#FF6411] leading-normal">
                  Your Puzzle is currently being generated. Please do not alter
                  your selections to avoid termination.
                </p>
              </div>
            )}

            {/* Error Banner */}
            {isError && (
              <div className="bg-[#FFE5E5] border-[1.5px] border-[rgba(240,0,0,0.5)] rounded-xl px-3.5 py-2.5 h-[64px]">
                <div className="flex items-center gap-1 mb-1">
                  <img src={errorIcon} alt="Error" className="w-5 h-5" />
                  <p className="text-sm font-semibold text-[#F00000]">
                    Your puzzle could not be generated!
                  </p>
                </div>
                <p className="text-xs text-text-secondary">
                  {errorMessage ||
                    "Hugging face encountered an error in the process."}
                </p>
              </div>
            )}

            {/* Success Banner */}
            {isSuccess && (
              <div className="bg-[#E8FFE5] border-[1.5px] border-[rgba(21,178,0,0.5)] rounded-xl px-3.5 py-2.5">
                <div className="flex items-center gap-1 mb-1">
                  <img src={lightningIcon} alt="Success" className="w-5 h-5" />
                  <p className="text-sm font-semibold text-[#14B100]">
                    Your Puzzle was generated successfully
                  </p>
                </div>
                <p className="text-xs text-text-secondary text-center">
                  Generated with Hugging face in 4.5 seconds
                </p>
              </div>
            )}

            {/* Generation Progress (Loading State) */}
            {isGenerating && (
              <div className="bg-white border-2 border-[#F2F2F2] rounded-xl p-3.5 h-[112px]">
                <p className="text-sm font-semibold text-text-heading mb-3.5">
                  Generation Progress
                </p>
                <div className="relative h-9 mb-2">
                  <img
                    src={progressBarIcon}
                    alt="Progress"
                    className="w-full h-9"
                  />
                </div>
                <div className="flex justify-between text-xs text-text-heading">
                  <span>Generate Topic</span>
                  <span>Create Image</span>
                  <span>Building Puzzle</span>
                  <span>Complete</span>
                </div>
              </div>
            )}

            {/* Preview Card - Mobile */}
            {(isGenerating || isSuccess || isError) && (
              <Card
                variant="outlined"
                padding="none"
                className="border-2 border-[#F2F2F2] rounded-xl p-3.5"
              >
                <div
                  className={`border-[1.5px] border-[#0055FF] rounded-lg h-[408px] ${
                    isGenerating ? "bg-[#FCFCFC]" : "bg-white"
                  } flex flex-col items-center justify-center gap-2 relative overflow-hidden`}
                >
                  {isGenerating ? (
                    // Loading State
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-16 h-16 relative">
                        <img
                          src={loadingSpinnerIcon}
                          alt="Loading"
                          className="w-16 h-16 animate-spin"
                        />
                      </div>
                      <p className="text-base text-text-secondary text-center">
                        Generating Puzzle
                      </p>
                    </div>
                  ) : isError && generatedPuzzle ? (
                    // Error State - Placeholder with message
                    <div className="w-full h-full p-2 flex flex-col">
                      {/* Topic Bar */}
                      <div className="bg-[#F2F2F2] border border-[#E6E6E6] rounded px-2 py-1.5 flex items-center justify-between mb-2">
                        <p className="text-xs font-medium text-text-heading">
                          Topic: {generatedPuzzle.topic}
                        </p>
                        <button className="w-4 h-4 flex items-center justify-center">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                            />
                          </svg>
                        </button>
                      </div>

                      {/* Error Placeholder */}
                      <div className="bg-[#F2F2F2] rounded-lg flex-1 flex flex-col items-center justify-center relative">
                        <div className="flex flex-col items-center gap-1">
                          <img
                            src={imagePlaceholderIcon}
                            alt="Error placeholder"
                            className="w-20 h-20"
                          />
                          <p className="text-sm text-text-secondary text-center">
                            Please regenerate your puzzle.
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : isSuccess && generatedPuzzle ? (
                    // Success State - Puzzle Display
                    <div className="w-full h-full p-2 flex flex-col">
                      {/* Topic Bar */}
                      <div className="bg-[#F2F2F2] border border-[#E6E6E6] rounded px-2 py-1.5 flex items-center justify-between mb-2">
                        <p className="text-xs font-medium text-text-heading">
                          Topic: {generatedPuzzle.topic}
                        </p>
                        <button className="w-4 h-4 flex items-center justify-center">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                            />
                          </svg>
                        </button>
                      </div>

                      {/* Puzzle Images Grid */}
                      <div className="bg-[#E5EEFF] rounded-lg p-2 flex-1 flex flex-wrap gap-2 items-start justify-center relative">
                        {generatedPuzzle.images.map((image, index) => (
                          <div
                            key={index}
                            className="w-[160px] h-[160px] relative rounded overflow-hidden group"
                          >
                            <img
                              src={image}
                              alt={`Puzzle piece ${index + 1}`}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                // Fallback to placeholder if image fails to load
                                const target = e.target as HTMLImageElement;
                                target.src = imagePlaceholderIcon;
                              }}
                            />
                            {/* Download button overlay */}
                            {image !== imagePlaceholderIcon &&
                              image.startsWith("http") && (
                                <button
                                  onClick={() => handleDownloadImage(image, index)}
                                  className="absolute top-2 right-2 w-8 h-8 bg-black bg-opacity-60 hover:bg-opacity-70 active:bg-opacity-80 rounded-full flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity touch-manipulation"
                                  aria-label={`Download puzzle image ${index + 1}`}
                                  title="Download image"
                                >
                                  <img
                                    src={downloadIcon}
                                    alt="Download"
                                    className="w-4 h-4 filter invert"
                                  />
                                </button>
                              )}
                          </div>
                        ))}
                        {/* Hint Badge */}
                        <div className="absolute left-1/2 top-[156px] -translate-x-1/2 border border-[#0055FF] rounded px-4 py-2 bg-gradient-to-r from-[rgba(0,85,255,0.25)] to-[rgba(147,96,255,0.25)]">
                          <p className="text-xs font-medium text-text-heading text-center">
                            Hint: {generatedPuzzle.hint}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
                <div className="flex items-center justify-between mt-4">
                  {isGenerating ? (
                    <Button
                      variant="primary"
                      fullWidth
                      disabled
                      className="h-12 text-base font-semibold"
                    >
                      <img
                        src={refreshIcon}
                        alt="Generating"
                        className="w-5 h-5 mr-2"
                      />
                      Generating ...
                    </Button>
                  ) : isError ? (
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={handleRegenerate}
                      className="h-12 text-base font-semibold"
                    >
                      <img
                        src={refreshIcon}
                        alt="Regenerate"
                        className="w-5 h-5 mr-2"
                      />
                      Regenerate
                    </Button>
                  ) : isSuccess ? (
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={() => {
                        // TODO: Implement download
                        console.log("Download puzzle");
                      }}
                      className="h-12 text-base font-semibold"
                    >
                      <img
                        src={downloadIcon}
                        alt="Download"
                        className="w-5 h-5 mr-2"
                      />
                      Download
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={handleGenerate}
                      className="h-12 text-base font-semibold"
                    >
                      Generate
                    </Button>
                  )}
                  {(isGenerating || isError || isSuccess) && (
                    <button className="w-9 h-12 border-[1.5px] border-[#0055FF] rounded-lg flex items-center justify-center">
                      <img
                        src={moreOptionsIcon}
                        alt="More options"
                        className="w-2.5 h-5"
                      />
                    </button>
                  )}
                </div>
              </Card>
            )}

            {/* Generate Button - Mobile Only (Default State) */}
            {generationStatus === "idle" && (
              <Button
                variant="primary"
                fullWidth
                onClick={handleGenerate}
                className="h-12 text-base font-semibold"
              >
                Generate
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed left-0 top-0 bottom-0 w-64 bg-white">
            <Sidebar
              logo={<Logo />}
              navItems={navItems}
              secondaryNavItems={secondaryNavItems}
              user={
                user
                  ? {
                      name: user.name,
                      avatar: user.avatar,
                      plan: user.plan || "Free",
                    }
                  : undefined
              }
              activePath={currentPath}
              onNavigate={(path) => {
                onNavigate?.(path);
                setSidebarOpen(false);
              }}
              onLogout={onLogout}
              onUpgrade={() => onNavigate?.("/upgrade")}
              onLogin={() => {
                onLogin?.();
                setSidebarOpen(false);
              }}
              plan={
                !user
                  ? { name: "Grifos-Lite", dailyLimit: { current: 5, max: 10 } }
                  : undefined
              }
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PuzzleGenerator;
