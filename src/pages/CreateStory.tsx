import React, { useState, useCallback } from "react";
import { Sidebar, Navbar } from "../components/organisms";
import { Button, Card, Input } from "../components/ui";

// Local icon imports (reusing existing assets for consistency)
import aiIcon from "../assets/icons/ai-icon.svg";
import lightningIcon from "../assets/icons/lightning.svg";
import progressBarIcon from "../assets/icons/progress-bar.svg";
import downloadIcon from "../assets/icons/download.svg";
import moreOptionsIcon from "../assets/icons/more-options.svg";
import refreshIcon from "../assets/icons/refresh.svg";
import imagePlaceholderIcon from "../assets/icons/image-placeholder.svg";

export interface CreateStoryProps {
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

const CreateStory: React.FC<CreateStoryProps> = ({
  user,
  onLogin,
  onLogout,
  onNavigate,
  currentPath = "/story",
}) => {
  // Left side state
  const [inputMethod, setInputMethod] = useState<"write" | "ai">("write");
  const [storyTitle, setStoryTitle] = useState<string>("");
  const [storyText, setStoryText] = useState<string>("");
  const [scenes, setScenes] = useState<number>(7);
  const [imageStyle, setImageStyle] = useState<
    "original" | "puzzle" | "artistic" | "realistic" | "cinematic"
  >("realistic");
  const [generateVideo, setGenerateVideo] = useState<boolean>(false);

  // Generation state
  type GenerationStatus = "idle" | "generating" | "success" | "error";
  const [generationStatus, setGenerationStatus] =
    useState<GenerationStatus>("idle");

  const isGenerating = generationStatus === "generating";
  const isSuccess = generationStatus === "success";
  const isError = generationStatus === "error";

  // Simple placeholder scenes (reuse same image for now)
  const [generatedScenes, setGeneratedScenes] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleGenerate = useCallback(() => {
    if (generationStatus === "generating") return;

    setGenerationStatus("generating");
    setErrorMessage("");
    setGeneratedScenes([]);

    // Simulate async flow with chance of failure (for demo)
    const shouldFail = Math.random() < 0.2; // 20% error chance

    setTimeout(() => {
      if (shouldFail) {
        setGenerationStatus("error");
        setErrorMessage(
          "Hugging face encountered an error in the process."
        );
        return;
      }

      setGeneratedScenes([
        imagePlaceholderIcon,
        imagePlaceholderIcon,
        imagePlaceholderIcon,
        imagePlaceholderIcon,
        imagePlaceholderIcon,
        imagePlaceholderIcon,
        imagePlaceholderIcon,
        imagePlaceholderIcon,
      ]);
      setGenerationStatus("success");
    }, 3000);
  }, [generationStatus]);

  const handleRegenerate = useCallback(() => {
    handleGenerate();
  }, [handleGenerate]);

  // Navigation items (matching Dashboard / PuzzleGenerator)
  const HomeIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  );
  const PuzzleIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
    </svg>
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

  const navItems = [
    { id: "home", label: "Home", path: "/", icon: <HomeIcon /> },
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

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleScenesChange = (value: number) => {
    const clamped = Math.min(20, Math.max(3, value));
    setScenes(clamped);
  };

  // Icon components for Story Input Method and Image Style
  const PenToolIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
    </svg>
  );

  const WandIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  );

  const ImageIconStyle = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );

  const PuzzleIconStyle = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
    </svg>
  );

  const PaletteIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
  );

  const SparkIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );

  const BookIconStyle = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  );

  const VideoIconStyle = () => (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );

  const methodLabel = inputMethod === "write" ? "Manual Input" : "AI Generate";
  const styleLabel =
    imageStyle.charAt(0).toUpperCase() + imageStyle.slice(1).toLowerCase();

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
        onLogout={onLogout}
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
                Create a Visual Story
              </h1>
              {/* Mobile: Collapse button (placeholder for future sections collapse) */}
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
              Convert your stories into stunning visual scenes with AI generated
              images
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left column */}
            <div className="flex-1 flex flex-col gap-5 lg:gap-6">
                {/* Left column */}
                  {/* Story Input Method */}
                  <section className="flex flex-col gap-3 lg:gap-4">
                    <h2 className="text-lg lg:text-[18px] font-bold text-text-heading">
                      Story Input Method
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-3">
                      {/* Write Story */}
                      <button
                        type="button"
                        onClick={() => setInputMethod("write")}
                        disabled={isGenerating}
                        className={`flex-1 flex flex-col items-center justify-center gap-2 rounded-lg border px-3 py-2 h-[88px] ${
                          inputMethod === "write"
                            ? "bg-[#FCFCFC] border-[#0055FF]"
                            : "bg-white border-[#E6E6E6]"
                        } ${isGenerating ? "opacity-60 cursor-not-allowed" : ""}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 flex items-center justify-center ${
                            inputMethod === "write" ? "text-[#0055FF]" : "text-text-secondary"
                          }`}>
                            <PenToolIcon />
                          </div>
                          <p
                            className={`text-base font-semibold ${
                              inputMethod === "write"
                                ? "text-text-heading"
                                : "text-text-secondary"
                            }`}
                          >
                            Write Story
                          </p>
                        </div>
                        <p
                          className={`text-sm ${
                            inputMethod === "write"
                              ? "text-text-heading"
                              : "text-text-secondary"
                          } text-center`}
                        >
                          Enter your own story
                        </p>
                      </button>

                      {/* AI Generate */}
                      <button
                        type="button"
                        onClick={() => setInputMethod("ai")}
                        disabled={isGenerating}
                        className={`flex-1 flex flex-col items-center justify-center gap-2 rounded-lg border px-3 py-2 h-[88px] ${
                          inputMethod === "ai"
                            ? "bg-[#FCFCFC] border-[#0055FF]"
                            : "bg-white border-[#E6E6E6]"
                        } ${isGenerating ? "opacity-60 cursor-not-allowed" : ""}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 flex items-center justify-center ${
                            inputMethod === "ai" ? "text-[#0055FF]" : "text-text-secondary"
                          }`}>
                            <WandIcon />
                          </div>
                          <p
                            className={`text-base font-semibold ${
                              inputMethod === "ai"
                                ? "text-text-heading"
                                : "text-text-secondary"
                            }`}
                          >
                            AI Generate
                          </p>
                        </div>
                        <p className="text-sm text-text-secondary text-center">
                          Let AI generate a story for you
                        </p>
                      </button>
                    </div>
                  </section>

                  {/* Story Title */}
                  <section className="flex flex-col gap-3 lg:gap-4">
                    <h2 className="text-lg lg:text-[18px] font-bold text-text-heading">
                      Story Title (Optional)
                    </h2>
                    <Input
                      placeholder="Enter a title for your story"
                      value={storyTitle}
                      disabled={isGenerating}
                      onChange={(e) => setStoryTitle(e.target.value)}
                    />
                  </section>

                  {/* Your Story */}
                  <section className="flex flex-col gap-3 lg:gap-4">
                    <h2 className="text-lg lg:text-[18px] font-bold text-text-heading">
                      Your Story
                    </h2>
                    <textarea
                      value={storyText}
                      onChange={(e) => setStoryText(e.target.value)}
                      placeholder="Once upon a time, in a far away land..."
                      disabled={isGenerating}
                      className={`w-full h-[120px] px-3 py-2 rounded-lg border border-[#E6E6E6] bg-white text-sm text-text-secondary placeholder:text-[#BFBFBF] focus:outline-none focus:ring-2 focus:ring-[#0055FF] focus:border-[#0055FF] resize-none ${
                        isGenerating ? "opacity-60 cursor-not-allowed" : ""
                      }`}
                    />
                  </section>

                  {/* Number of Scenes */}
                  <section className="flex flex-col gap-3 lg:gap-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg lg:text-[18px] font-bold text-text-heading">
                        Number of Scenes
                      </h2>
                      <p className="text-base font-bold text-[#0055FF]">
                        {scenes}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <input
                        type="range"
                        min={3}
                        max={20}
                        value={scenes}
                        disabled={isGenerating}
                        onChange={(e) =>
                          handleScenesChange(Number(e.target.value))
                        }
                        className="w-full accent-[#0055FF]"
                      />
                      <div className="flex justify-between text-xs text-text-muted">
                        <span>3 Scenes</span>
                        <span>{scenes} Scenes</span>
                      </div>
                    </div>
                  </section>

                  {/* Image Style */}
                  <section className="flex flex-col gap-3 lg:gap-4">
                    <h2 className="text-lg lg:text-[18px] font-bold text-text-heading">
                      Image Style
                    </h2>
                    <div className="flex flex-wrap gap-3">
                      {[
                        { id: "original", label: "Original", icon: <ImageIconStyle /> },
                        { id: "puzzle", label: "Puzzle", icon: <PuzzleIconStyle /> },
                        { id: "artistic", label: "Artistic", icon: <PaletteIcon /> },
                        { id: "realistic", label: "Realistic", icon: <SparkIcon /> },
                        { id: "cinematic", label: "Cinematic", icon: <BookIconStyle /> },
                      ].map((style) => {
                        const selected = imageStyle === style.id;
                        return (
                          <button
                            key={style.id}
                            type="button"
                            onClick={() =>
                              setImageStyle(
                                style.id as
                                  | "original"
                                  | "puzzle"
                                  | "artistic"
                                  | "realistic"
                                  | "cinematic"
                              )
                            }
                            disabled={isGenerating}
                            className={`flex items-center gap-3 px-4 py-2 rounded-full border ${
                              selected
                                ? "bg-[#FCFCFC] border-[#0055FF]"
                                : "bg-white border-[#E6E6E6]"
                            } ${
                              isGenerating
                                ? "opacity-60 cursor-not-allowed"
                                : ""
                            }`}
                          >
                            <div className={`w-5 h-5 flex items-center justify-center ${
                              selected ? "text-[#0055FF]" : "text-text-secondary"
                            }`}>
                              {style.icon}
                            </div>
                            <span
                              className={`text-sm ${
                                selected
                                  ? "text-text-heading font-medium"
                                  : "text-text-secondary"
                              }`}
                            >
                              {style.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>

                  {/* Generate Video */}
                  <section className="flex flex-col gap-3 lg:gap-4">
                    <Card
                      variant="default"
                      padding="md"
                      className="bg-[#FCFCFC] border-[#E6E6E6] flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 flex items-center justify-center text-[#0055FF]">
                          <VideoIconStyle />
                        </div>
                        <div className="flex flex-col">
                          <p className="text-base font-semibold text-text-heading">
                            Generate Video
                          </p>
                          <p className="text-sm text-text-secondary">
                            Create a video with narration from the scenes
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          !isGenerating &&
                          setGenerateVideo((prev) => !prev)
                        }
                        className={`w-10 h-5 rounded-full border border-[#E6E6E6] flex items-center ${
                          generateVideo ? "bg-[#0055FF]" : "bg-white"
                        } ${isGenerating ? "opacity-60 cursor-not-allowed" : ""}`}
                        aria-pressed={generateVideo}
                      >
                        <span
                          className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform ${
                            generateVideo ? "translate-x-5" : "translate-x-1"
                          }`}
                        />
                      </button>
                    </Card>
                  </section>
                </div>

                {/* Right column */}
                <div className="w-full lg:w-[408px] flex-shrink-0 flex flex-col gap-4">
                  {/* Warning Banner */}
                  {isGenerating && (
                    <div className="bg-[#FFEEE5] border border-[rgba(255,100,17,0.5)] rounded-lg px-3.5 py-2">
                      <p className="text-sm text-[#FF6411] leading-normal">
                        Your Scenes are currently being generated. Please do
                        not alter your selections to avoid termination.
                      </p>
                    </div>
                  )}

                  {/* Error Banner */}
                  {isError && (
                    <div className="bg-[#FFE5E5] border-[1.5px] border-[rgba(240,0,0,0.5)] rounded-xl px-3.5 py-2.5 h-[80px]">
                      <div className="flex items-center gap-1 mb-1">
                        <span className="w-6 h-6 rounded bg-[#F00000] flex items-center justify-center text-white text-xs">
                          !
                        </span>
                        <p className="text-sm font-semibold text-[#F00000]">
                          Your story scenes could not be generated!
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
                      <div className="flex items-center gap-2 mb-1">
                        <img
                          src={lightningIcon}
                          alt="Success"
                          className="w-6 h-6"
                        />
                        <p className="text-sm font-semibold text-[#14B100]">
                          Your Story Scenes were generated successfully
                        </p>
                      </div>
                      <p className="text-xs text-text-secondary text-center">
                        Generated with Hugging face in 35 seconds
                      </p>
                    </div>
                  )}

                  {/* Generation Progress */}
                  {isGenerating && (
                    <div className="bg-white border-2 border-[#F2F2F2] rounded-xl p-3.5 h-[112px]">
                      <p className="text-sm font-semibold text-text-heading mb-3.5">
                        Generation Progress (10 minutes left)
                      </p>
                      <div className="relative h-9 mb-2">
                        <img
                          src={progressBarIcon}
                          alt="Progress"
                          className="w-full h-9"
                        />
                      </div>
                      <div className="flex justify-between text-xs text-text-heading">
                        <span>Generate Story</span>
                        <span>Generate Scenes</span>
                        <span>Generate Images</span>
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
                      className={`border-[1.5px] border-[#0055FF] rounded-lg h-[364px] ${
                        isGenerating || isSuccess || isError
                          ? "bg-[#FCFCFC]"
                          : "bg-white"
                      } flex flex-col items-center justify-center gap-2 relative overflow-hidden`}
                    >
                      {isGenerating ? (
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-14 h-14 rounded-full border-2 border-[#E5EEFF] flex items-center justify-center">
                            <img
                              src={aiIcon}
                              alt="AI"
                              className="w-8 h-8"
                            />
                          </div>
                          <p className="text-base text-text-secondary text-center">
                            Generating Scenes
                          </p>
                        </div>
                      ) : isError ? (
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-[216px] h-[232px] bg-[#F2F2F2] rounded-lg flex items-center justify-center">
                            <div className="flex flex-col items-center gap-2">
                              <img
                                src={imagePlaceholderIcon}
                                alt="Scene placeholder"
                                className="w-16 h-16"
                              />
                              <p className="text-sm text-text-secondary text-center">
                                Please regenerate your scenes.
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : isSuccess && generatedScenes.length > 0 ? (
                        <div className="w-full h-full p-3 flex flex-wrap gap-4 justify-center items-start overflow-y-auto">
                          {generatedScenes.map((src, index) => (
                            <div
                              key={index}
                              className="w-[104px] h-[96px] bg-[#FCFCFC] border border-[#E6E6E6] rounded relative overflow-hidden"
                            >
                              <img
                                src={src}
                                alt={`Scene ${index + 1}`}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <img
                            src={aiIcon}
                            alt="AI"
                            className="w-14 h-14"
                          />
                          <p className="text-base text-text-secondary text-center">
                            Your story scenes will appear here
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Primary actions under preview */}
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
                          onClick={() => {
                            // TODO: implement download images
                            console.log("Download images");
                          }}
                          className="max-w-[328px]"
                        >
                          <img
                            src={downloadIcon}
                            alt="Download"
                            className="w-5 h-5 mr-2"
                          />
                          Download Images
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

                      {(isGenerating || isSuccess || isError) && (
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

                {/* Generation Summary */}
                  <Card
                    variant="outlined"
                    padding="md"
                    className="border-2 border-[#F2F2F2] rounded-xl"
                  >
                    <h3 className="text-lg font-bold text-text-heading mb-3">
                      Generation Summary
                    </h3>
                    <div className="flex flex-col gap-3 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-text-secondary">Method</span>
                        <span className="text-text-heading">
                          {methodLabel}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-text-secondary">Scenes</span>
                        <span className="text-text-heading">
                          {scenes} Scenes
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-text-secondary">Style</span>
                        <span className="text-text-heading">
                          {styleLabel}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-text-secondary">Video</span>
                        <span className="text-text-heading">
                          {generateVideo ? "Yes" : "No"}
                        </span>
                      </div>
                    </div>
                  </Card>
                </div>
          </div>

          {/* Mobile-only: bottom primary Generate button when idle */}
          {generationStatus === "idle" && (
            <div className="lg:hidden mt-6">
              <Button
                variant="primary"
                fullWidth
                onClick={handleGenerate}
                className="h-12 text-base font-semibold"
              >
                Generate
              </Button>
            </div>
          )}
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

export default CreateStory;


