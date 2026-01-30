import React, { useState, useCallback, useRef } from "react";
import { Sidebar, Navbar } from "../components/organisms";
import { Button, Card, Input } from "../components/ui";

// Local icon imports
import aiIcon from "../assets/icons/ai-icon.svg";
import puzzleIcon from "../assets/icons/puzzle.svg";
import loadingSpinnerIcon from "../assets/icons/loading-spinner.svg";
import refreshIcon from "../assets/icons/refresh.svg";
import downloadIcon from "../assets/icons/download.svg";
import moreOptionsIcon from "../assets/icons/more-options.svg";
import lightningIcon from "../assets/icons/lightning.svg";
import progressBarIcon from "../assets/icons/progress-bar.svg";

/**
 * VideoGenerator Component
 *
 * Page for creating videos from images with audio.
 * Supports default, generating, success, and error states.
 */

export interface VideoGeneratorProps {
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

// Frame rate options
const frameRates = [
  { id: "24fps", label: "24fps" },
  { id: "30fps", label: "30fps" },
  { id: "60fps", label: "60fps" },
] as const;

// Resolution options
const resolutions = [
  { id: "720p", label: "720p" },
  { id: "1080p", label: "1080p" },
  { id: "4k", label: "4K" },
] as const;

// Output format options
const outputFormats = [
  { id: "mp4", label: ".mp4" },
  { id: "mov", label: ".mov" },
  { id: "avi", label: ".avi" },
] as const;

// Merged audio options
const mergedAudios = [
  { id: "audio1", label: "Audio 1" },
  { id: "audio2", label: "Audio 2" },
  { id: "audio3", label: "Audio 3" },
] as const;

const VideoGenerator: React.FC<VideoGeneratorProps> = ({
  user,
  onLogin,
  onLogout,
  onNavigate,
  currentPath = "/video",
}) => {
  // Form state
  const [imageUrl, setImageUrl] = useState<string>("");
  const [audioUrl, setAudioUrl] = useState<string>("");
  const [durationPerImage, setDurationPerImage] = useState<string>("");
  const [frameRate, setFrameRate] = useState<string>("");
  const [resolution, setResolution] = useState<string>("");
  const [outputFormat, setOutputFormat] = useState<string>("");
  const [useTextToSpeech, setUseTextToSpeech] = useState<boolean>(false);
  const [enableAudioOverlay, setEnableAudioOverlay] = useState<boolean>(false);
  const [mergedAudio, setMergedAudio] = useState<string>("");
  const [showFrameRateDropdown, setShowFrameRateDropdown] = useState<boolean>(false);
  const [showResolutionDropdown, setShowResolutionDropdown] = useState<boolean>(false);
  const [showOutputFormatDropdown, setShowOutputFormatDropdown] = useState<boolean>(false);
  const [showMergedAudioDropdown, setShowMergedAudioDropdown] = useState<boolean>(false);

  // Generation state
  type GenerationStatus = "idle" | "generating" | "success" | "error";
  const [generationStatus, setGenerationStatus] =
    useState<GenerationStatus>("idle");
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [generationTime, setGenerationTime] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [generationProgress, setGenerationProgress] = useState<number>(0); // 0-3 (0=Merge Images, 1=Attach Audio, 2=Create Video, 3=Complete)
  const [timeRemaining, setTimeRemaining] = useState<number>(10); // minutes

  const isGenerating = generationStatus === "generating";
  const isSuccess = generationStatus === "success";
  const isError = generationStatus === "error";

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Handle generate
  const handleGenerate = useCallback(() => {
    // Validate inputs
    if (!imageUrl.trim()) {
      alert("Please enter an image URL or upload an image.");
      return;
    }

    setGenerationStatus("generating");
    setGeneratedVideo(null);
    setErrorMessage(null);
    setGenerationProgress(0);
    setTimeRemaining(10);

    // Simulate generation progress
    const progressSteps = [
      { step: 0, delay: 2000 }, // Merge Images
      { step: 1, delay: 3000 }, // Attach Audio
      { step: 2, delay: 4000 }, // Create Video
      { step: 3, delay: 1000 }, // Complete
    ];

    let currentStep = 0;
    const simulateProgress = () => {
      if (currentStep < progressSteps.length) {
        const { step, delay } = progressSteps[currentStep];
        timeoutRef.current = setTimeout(() => {
          setGenerationProgress(step);
          setTimeRemaining(Math.max(0, 10 - (step + 1) * 2.5));
          currentStep++;
          if (currentStep < progressSteps.length) {
            simulateProgress();
          } else {
            // Simulate success or error
            const isSuccessful = Math.random() > 0.2; // 80% success
            const time = Math.random() * 2 + 8; // 8-10 seconds
            setGenerationTime(time);

            if (isSuccessful) {
              setGenerationStatus("success");
              setGeneratedVideo(
                "https://www.figma.com/api/mcp/asset/a4375a7a-1c40-4efb-bb22-ac57b5bd658e"
              );
            } else {
              setGenerationStatus("error");
              setErrorMessage("Video generation encountered an error in the process.");
            }
          }
        }, delay);
      }
    };
    simulateProgress();
  }, [imageUrl]);

  // Handle regenerate
  const handleRegenerate = useCallback(() => {
    handleGenerate();
  }, [handleGenerate]);

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Icon components for navigation (matching Dashboard and PuzzleGenerator)
  const PuzzleIcon = () => (
    <img src={puzzleIcon} alt="Puzzle" className="w-4 h-4" />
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
  const HomeIcon = () => (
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
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
  );

  // Navigation items (matching Dashboard and PuzzleGenerator)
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

  // Secondary navigation items (matching Dashboard and PuzzleGenerator)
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

  // Microphone icon for audio settings
  const MicrophoneIconLarge = () => (
    <svg
      className="w-8 h-8"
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
        {/* Page Content */}
        <div className="px-5 pt-6 lg:px-8 lg:pt-6 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Column - Form */}
            <div className="flex-1 flex flex-col gap-5 lg:gap-6">
              {/* Page Title */}
              <section className="flex flex-col gap-3 lg:gap-4">
                <h1 className="text-2xl font-bold text-text-heading">
                  Create Quality Videos
                </h1>
                <p className="text-base text-text-secondary">
                  Create quality videos with audio from images.
                </p>
              </section>

              {/* Your Image */}
              <section className="flex flex-col gap-3 lg:gap-4">
                <label className="text-lg font-bold text-text-heading">
                  Your Image
                </label>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Enter a URL here or click the upload button to upload images."
                    disabled={isGenerating}
                    className="flex-1 bg-[#FCFCFC]"
                  />
                  <Button
                    variant="outline"
                    onClick={() => {
                      // TODO: Implement file upload
                      console.log("Upload image");
                    }}
                    disabled={isGenerating}
                    className="border-[#0055FF] text-[#0055FF] whitespace-nowrap"
                  >
                    Upload an Image
                  </Button>
                </div>
              </section>

              {/* Your audio (optional) */}
              <section className="flex flex-col gap-3 lg:gap-4">
                <label className="text-lg font-bold text-text-heading">
                  Your audio (optional)
                </label>
                <Input
                  type="text"
                  value={audioUrl}
                  onChange={(e) => setAudioUrl(e.target.value)}
                  placeholder="Enter a URL for your audio if you have one"
                  disabled={isGenerating}
                  className="bg-[#FCFCFC]"
                />
              </section>

              {/* Duration per Image and Video Frame Rate */}
              <section className="flex flex-col sm:flex-row gap-6">
                <div className="flex-1 flex flex-col gap-3 lg:gap-4">
                  <label className="text-lg font-bold text-text-heading">
                    Duration per Image
                  </label>
                  <Input
                    type="text"
                    value={durationPerImage}
                    onChange={(e) => setDurationPerImage(e.target.value)}
                    placeholder="7 seconds"
                    disabled={isGenerating}
                    className="bg-[#FCFCFC]"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-3 lg:gap-4">
                  <label className="text-lg font-bold text-text-heading">
                    Video Frame Rate
                  </label>
                  <div className="relative">
                    <button
                      onClick={() => !isGenerating && setShowFrameRateDropdown(!showFrameRateDropdown)}
                      disabled={isGenerating}
                      className="w-full h-12 px-3 py-2 rounded-lg border border-[#E6E6E6] bg-[#FCFCFC] text-sm text-left flex items-center justify-between disabled:cursor-not-allowed"
                    >
                      <span className={frameRate ? "text-text-primary" : "text-[#BFBFBF]"}>
                        {frameRate
                          ? frameRates.find((f) => f.id === frameRate)?.label
                          : "Select a Frame Rate below"}
                      </span>
                      <svg
                        className={`w-5 h-5 transition-transform ${
                          showFrameRateDropdown ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {showFrameRateDropdown && !isGenerating && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-[#E6E6E6] rounded-lg shadow-lg">
                        {frameRates.map((rate) => (
                          <button
                            key={rate.id}
                            onClick={() => {
                              setFrameRate(rate.id);
                              setShowFrameRateDropdown(false);
                            }}
                            className="w-full px-3 py-2 text-left text-sm text-text-primary hover:bg-[#F5F5F5] first:rounded-t-lg last:rounded-b-lg"
                          >
                            {rate.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* Video Resolution and Video Output Format */}
              <section className="flex flex-col sm:flex-row gap-6">
                <div className="flex-1 flex flex-col gap-3 lg:gap-4">
                  <label className="text-lg font-bold text-text-heading">
                    Video Resolution
                  </label>
                  <div className="relative">
                    <button
                      onClick={() => !isGenerating && setShowResolutionDropdown(!showResolutionDropdown)}
                      disabled={isGenerating}
                      className="w-full h-12 px-3 py-2 rounded-lg border border-[#E6E6E6] bg-[#FCFCFC] text-sm text-left flex items-center justify-between disabled:cursor-not-allowed"
                    >
                      <span className={resolution ? "text-text-primary" : "text-[#BFBFBF]"}>
                        {resolution
                          ? resolutions.find((r) => r.id === resolution)?.label
                          : "Select a resolution below"}
                      </span>
                      <svg
                        className={`w-5 h-5 transition-transform ${
                          showResolutionDropdown ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {showResolutionDropdown && !isGenerating && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-[#E6E6E6] rounded-lg shadow-lg">
                        {resolutions.map((res) => (
                          <button
                            key={res.id}
                            onClick={() => {
                              setResolution(res.id);
                              setShowResolutionDropdown(false);
                            }}
                            className="w-full px-3 py-2 text-left text-sm text-text-primary hover:bg-[#F5F5F5] first:rounded-t-lg last:rounded-b-lg"
                          >
                            {res.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex-1 flex flex-col gap-3 lg:gap-4">
                  <label className="text-lg font-bold text-text-heading">
                    Video Output Format
                  </label>
                  <div className="relative">
                    <button
                      onClick={() => !isGenerating && setShowOutputFormatDropdown(!showOutputFormatDropdown)}
                      disabled={isGenerating}
                      className="w-full h-12 px-3 py-2 rounded-lg border border-[#E6E6E6] bg-[#FCFCFC] text-sm text-left flex items-center justify-between disabled:cursor-not-allowed"
                    >
                      <span className={outputFormat ? "text-text-primary" : "text-[#BFBFBF]"}>
                        {outputFormat
                          ? outputFormats.find((f) => f.id === outputFormat)?.label
                          : "Select a video output format below"}
                      </span>
                      <svg
                        className={`w-5 h-5 transition-transform ${
                          showOutputFormatDropdown ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {showOutputFormatDropdown && !isGenerating && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-[#E6E6E6] rounded-lg shadow-lg">
                        {outputFormats.map((format) => (
                          <button
                            key={format.id}
                            onClick={() => {
                              setOutputFormat(format.id);
                              setShowOutputFormatDropdown(false);
                            }}
                            className="w-full px-3 py-2 text-left text-sm text-text-primary hover:bg-[#F5F5F5] first:rounded-t-lg last:rounded-b-lg"
                          >
                            {format.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* Audio Settings */}
              <section className="flex flex-col gap-3 lg:gap-4">
                <label className="text-lg font-bold text-text-heading">
                  Audio Settings
                </label>
                <Card
                  variant="outlined"
                  padding="md"
                  className={`border-[1.5px] ${
                    useTextToSpeech ? "border-[#0055FF] bg-[#FCFCFC]" : "border-[#E6E6E6] bg-[#FCFCFC]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <MicrophoneIconLarge />
                      <div className="flex flex-col gap-1">
                        <h3 className="text-base font-semibold text-text-heading">
                          Use Text-To-Speech
                        </h3>
                        <p className="text-sm text-text-secondary">
                          Use our Text-to-Speech service to provide audio for your video.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => !isGenerating && setUseTextToSpeech(!useTextToSpeech)}
                      disabled={isGenerating}
                      className={`relative w-10 h-5 rounded-full transition-colors ${
                        useTextToSpeech ? "bg-[#0055FF]" : "bg-[#E6E6E6]"
                      } disabled:cursor-not-allowed`}
                    >
                      <div
                        className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${
                          useTextToSpeech ? "translate-x-5" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>
                </Card>
                <Card
                  variant="outlined"
                  padding="md"
                  className={`border-[1.5px] ${
                    enableAudioOverlay ? "border-[#0055FF] bg-[#FCFCFC]" : "border-[#E6E6E6] bg-[#FCFCFC]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <MicrophoneIconLarge />
                      <div className="flex flex-col gap-1">
                        <h3 className="text-base font-semibold text-text-heading">
                          Enable Audio Overlay Support
                        </h3>
                        <p className="text-sm text-text-secondary">
                          Use our Text-to-Speech service to synchronize your audio
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => !isGenerating && setEnableAudioOverlay(!enableAudioOverlay)}
                      disabled={isGenerating}
                      className={`relative w-10 h-5 rounded-full transition-colors ${
                        enableAudioOverlay ? "bg-[#0055FF]" : "bg-[#E6E6E6]"
                      } disabled:cursor-not-allowed`}
                    >
                      <div
                        className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${
                          enableAudioOverlay ? "translate-x-5" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>
                </Card>
              </section>

              {/* Select a Merged Audio */}
              <section className="flex flex-col gap-3 lg:gap-4">
                <label className="text-lg font-bold text-text-heading">
                  Select a Merged Audio
                </label>
                <div className="relative">
                  <button
                    onClick={() => !isGenerating && setShowMergedAudioDropdown(!showMergedAudioDropdown)}
                    disabled={isGenerating}
                    className="w-full h-12 px-3 py-2 rounded-lg border border-[#E6E6E6] bg-white text-sm text-left flex items-center justify-between disabled:cursor-not-allowed"
                  >
                    <span className={mergedAudio ? "text-text-primary" : "text-[#BFBFBF]"}>
                      {mergedAudio
                        ? mergedAudios.find((a) => a.id === mergedAudio)?.label
                        : "Select a merged audio below"}
                    </span>
                    <svg
                      className={`w-5 h-5 transition-transform ${
                        showMergedAudioDropdown ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {showMergedAudioDropdown && !isGenerating && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-[#E6E6E6] rounded-lg shadow-lg">
                      {mergedAudios.map((audio) => (
                        <button
                          key={audio.id}
                          onClick={() => {
                            setMergedAudio(audio.id);
                            setShowMergedAudioDropdown(false);
                          }}
                          className="w-full px-3 py-2 text-left text-sm text-text-primary hover:bg-[#F5F5F5] first:rounded-t-lg last:rounded-b-lg"
                        >
                          {audio.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </div>

            {/* Right Column - Preview */}
            <div className="lg:w-[408px] flex flex-col gap-4">
              {/* Warning Banner (Generating) */}
              {isGenerating && (
                <div className="bg-[#FFEEE5] border border-[rgba(255,100,17,0.5)] rounded-lg px-3.5 py-2">
                  <p className="text-sm text-[#FF6411]">
                    Your video is currently being generated. Please do not alter your selections to avoid termination.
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
                      Your Video was generated successfully
                    </p>
                  </div>
                  <p className="text-sm text-text-secondary text-center">
                    Generated in {generationTime.toFixed(1)} seconds
                  </p>
                </div>
              )}

              {/* Generation Progress Card (Generating) */}
              {isGenerating && (
                <Card
                  variant="outlined"
                  padding="md"
                  className="border-2 border-[#F2F2F2]"
                >
                  <h3 className="text-base font-semibold text-text-heading mb-4">
                    Generation Progress ({timeRemaining.toFixed(0)} minutes left)
                  </h3>
                  <div className="relative mb-2">
                    <img
                      src={progressBarIcon}
                      alt="Progress"
                      className="w-full h-9"
                    />
                    <div className="flex justify-between text-xs text-text-heading mt-2">
                      <span className={generationProgress >= 0 ? "text-[#0055FF]" : ""}>
                        Merge Images
                      </span>
                      <span className={generationProgress >= 1 ? "text-[#0055FF]" : ""}>
                        Attach Audio
                      </span>
                      <span className={generationProgress >= 2 ? "text-[#0055FF]" : ""}>
                        Create Video
                      </span>
                      <span className={generationProgress >= 3 ? "text-[#0055FF]" : ""}>
                        Complete
                      </span>
                    </div>
                  </div>
                </Card>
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
                        Generating Video
                      </p>
                    </div>
                  ) : isError ? (
                    // Error State
                    <div className="flex flex-col items-center gap-2">
                      <img
                        src={aiIcon}
                        alt="Error"
                        className="w-20 h-20"
                      />
                      <p className="text-sm text-text-secondary text-center">
                        {errorMessage || "Please regenerate your video."}
                      </p>
                    </div>
                  ) : isSuccess && generatedVideo ? (
                    // Success State - Video Display
                    <div className="w-full h-full p-2 flex flex-col">
                      {/* Generated Video */}
                      <div className="flex-1 flex items-center justify-center relative">
                        <div className="border-4 border-[#E5EEFF] rounded-lg w-[344px] h-[344px] relative">
                          <img
                            src={generatedVideo}
                            alt="Generated Video"
                            className="w-full h-full object-cover rounded-lg"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Default State
                    <div className="flex flex-col items-center justify-center gap-2">
                      <img
                        src={aiIcon}
                        alt="AI"
                        className="w-14 h-14"
                      />
                      <p className="text-base text-text-secondary text-center">
                        Your generated image will appear here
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
                      onClick={() => {
                        // TODO: Implement download
                        console.log("Download video");
                      }}
                      className="max-w-[328px]"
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

              {/* Generation Summary */}
              <Card
                variant="outlined"
                padding="md"
                className="border-2 border-[#F2F2F2] rounded-xl"
              >
                <h3 className="text-lg font-bold text-text-heading mb-4">
                  Generation Summary
                </h3>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      Duration per scene
                    </span>
                    <span className="text-sm text-text-heading">
                      {durationPerImage || "Manual Input"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      Frame Rate
                    </span>
                    <span className="text-sm text-text-heading">
                      {frameRate ? frameRates.find((f) => f.id === frameRate)?.label : "7 Scenes"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      Resolution
                    </span>
                    <span className="text-sm text-text-heading">
                      {resolution ? resolutions.find((r) => r.id === resolution)?.label : "Realistic"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      Output format
                    </span>
                    <span className="text-sm text-text-heading">
                      {outputFormat ? outputFormats.find((f) => f.id === outputFormat)?.label : ".mp4"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      Text-to-Speech
                    </span>
                    <span className="text-sm text-text-heading">
                      {useTextToSpeech ? "Yes" : "No"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      Audio Overlay Support
                    </span>
                    <span className="text-sm text-text-heading">
                      {enableAudioOverlay ? "Yes" : "No"}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoGenerator;

