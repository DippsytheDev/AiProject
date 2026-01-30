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
 * TextToSpeech Component
 *
 * Page for creating realistic narrations from text.
 * Supports default, generating, success, and error states.
 */

export interface TextToSpeechProps {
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

// Voice options
const voices = [
  { id: "rachel", label: "Rachel", description: "Professional, Clear" },
  { id: "domi", label: "Domi", description: "Warm Friendly" },
  { id: "bella", label: "Bella", description: "Energetic, Young" },
  { id: "zainab", label: "Zainab", description: "Expressionate, Clear" },
  { id: "idera", label: "Idera", description: "Calm, Soothing" },
  { id: "emma", label: "Emma", description: "British English" },
] as const;

// Audio format options
const audioFormats = [
  { id: "mp3", label: ".mp3" },
  { id: "wav", label: ".wav" },
  { id: "ogg", label: ".ogg" },
] as const;

// Provider options
const providers = [
  { id: "yarngpt", label: "YarnGPT.ai" },
  { id: "elevenlabs", label: "ElevenLabs" },
  { id: "azure", label: "Azure TTS" },
] as const;

const TextToSpeech: React.FC<TextToSpeechProps> = ({
  user,
  onLogin,
  onLogout,
  onNavigate,
  currentPath = "/tts",
}) => {
  // Form state
  const [textScenes, setTextScenes] = useState<string>("");
  const [selectedVoice, setSelectedVoice] = useState<string>("");
  const [audioFormat, setAudioFormat] = useState<string>("");
  const [audioProvider, setAudioProvider] = useState<string>("");
  const [showVoiceDropdown, setShowVoiceDropdown] = useState<boolean>(false);
  const [showFormatDropdown, setShowFormatDropdown] = useState<boolean>(false);
  const [showProviderDropdown, setShowProviderDropdown] = useState<boolean>(false);

  // Generation state
  type GenerationStatus = "idle" | "generating" | "success" | "error";
  const [generationStatus, setGenerationStatus] =
    useState<GenerationStatus>("idle");
  const [generatedAudios, setGeneratedAudios] = useState<string[]>([]);
  const [generationTime, setGenerationTime] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [generationProgress, setGenerationProgress] = useState<number>(0); // 0-2 (0=Generate Scenes, 1=Generating Audio, 2=Complete)
  const [timeRemaining, setTimeRemaining] = useState<number>(10); // minutes

  const isGenerating = generationStatus === "generating";
  const isSuccess = generationStatus === "success";
  const isError = generationStatus === "error";

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Handle generate
  const handleGenerate = useCallback(() => {
    // Validate inputs
    if (!textScenes.trim()) {
      alert("Please enter text to convert into speech.");
      return;
    }
    if (!selectedVoice) {
      alert("Please select an audio voice.");
      return;
    }
    if (!audioFormat) {
      alert("Please select an audio format.");
      return;
    }
    if (!audioProvider) {
      alert("Please select an audio provider.");
      return;
    }

    setGenerationStatus("generating");
    setGeneratedAudios([]);
    setErrorMessage(null);
    setGenerationProgress(0);
    setTimeRemaining(10);

    // Simulate generation progress
    const progressSteps = [
      { step: 0, delay: 2000 }, // Generate Scenes
      { step: 1, delay: 4000 }, // Generating Audio
      { step: 2, delay: 1000 }, // Complete
    ];

    let currentStep = 0;
    const simulateProgress = () => {
      if (currentStep < progressSteps.length) {
        const { step, delay } = progressSteps[currentStep];
        timeoutRef.current = setTimeout(() => {
          setGenerationProgress(step);
          setTimeRemaining(Math.max(0, 10 - (step + 1) * 3.33));
          currentStep++;
          if (currentStep < progressSteps.length) {
            simulateProgress();
          } else {
            // Simulate success or error
            const isSuccessful = Math.random() > 0.2; // 80% success
            const time = Math.random() * 10 + 40; // 40-50 seconds
            setGenerationTime(time);

            if (isSuccessful) {
              setGenerationStatus("success");
              // Generate 7 audio segments (as shown in design)
              setGeneratedAudios([
                "https://www.figma.com/api/mcp/asset/a4375a7a-1c40-4efb-bb22-ac57b5bd658e",
                "https://www.figma.com/api/mcp/asset/a4375a7a-1c40-4efb-bb22-ac57b5bd658e",
                "https://www.figma.com/api/mcp/asset/a4375a7a-1c40-4efb-bb22-ac57b5bd658e",
                "https://www.figma.com/api/mcp/asset/a4375a7a-1c40-4efb-bb22-ac57b5bd658e",
                "https://www.figma.com/api/mcp/asset/a4375a7a-1c40-4efb-bb22-ac57b5bd658e",
                "https://www.figma.com/api/mcp/asset/a4375a7a-1c40-4efb-bb22-ac57b5bd658e",
                "https://www.figma.com/api/mcp/asset/a4375a7a-1c40-4efb-bb22-ac57b5bd658e",
              ]);
            } else {
              setGenerationStatus("error");
              setErrorMessage("Audio generation encountered an error in the process.");
            }
          }
        }, delay);
      }
    };
    simulateProgress();
  }, [textScenes, selectedVoice, audioFormat, audioProvider]);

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
                  Create Realistic Narrations
                </h1>
                <p className="text-base text-text-secondary">
                  Convert texts into natural sounding narrations.
                </p>
              </section>

              {/* Your Text Scenes */}
              <section className="flex flex-col gap-3 lg:gap-4">
                <label className="text-lg font-bold text-text-heading">
                  Your Text Scenes
                </label>
                <textarea
                  value={textScenes}
                  onChange={(e) => setTextScenes(e.target.value)}
                  placeholder="Enter the text you wanna convert into speech."
                  disabled={isGenerating}
                  className="w-full h-[168px] px-3 py-3 rounded-lg border border-[#E6E6E6] bg-[#FCFCFC] text-sm text-text-primary placeholder:text-[#BFBFBF] focus:outline-none focus:border-[#0055FF] resize-none disabled:bg-[#FCFCFC] disabled:cursor-not-allowed"
                />
              </section>

              {/* Audio Voice and Audio Format */}
              <section className="flex flex-col sm:flex-row gap-6">
                <div className="flex-1 flex flex-col gap-3 lg:gap-4">
                  <label className="text-lg font-bold text-text-heading">
                    Audio Voice
                  </label>
                  <div className="relative">
                    <button
                      onClick={() => !isGenerating && setShowVoiceDropdown(!showVoiceDropdown)}
                      disabled={isGenerating}
                      className="w-full h-12 px-3 py-2 rounded-lg border border-[#E6E6E6] bg-[#FCFCFC] text-sm text-left flex items-center justify-between disabled:cursor-not-allowed"
                    >
                      <span className={selectedVoice ? "text-text-primary" : "text-[#BFBFBF]"}>
                        {selectedVoice
                          ? voices.find((v) => v.id === selectedVoice)?.label
                          : "Select a narration voice below"}
                      </span>
                      <svg
                        className={`w-5 h-5 transition-transform ${
                          showVoiceDropdown ? "rotate-180" : ""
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
                    {showVoiceDropdown && !isGenerating && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-[#E6E6E6] rounded-lg shadow-lg">
                        {voices.map((voice) => (
                          <button
                            key={voice.id}
                            onClick={() => {
                              setSelectedVoice(voice.id);
                              setShowVoiceDropdown(false);
                            }}
                            className="w-full px-3 py-2 text-left text-sm text-text-primary hover:bg-[#F5F5F5] first:rounded-t-lg last:rounded-b-lg"
                          >
                            {voice.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex-1 flex flex-col gap-3 lg:gap-4">
                  <label className="text-lg font-bold text-text-heading">
                    Audio Format
                  </label>
                  <div className="relative">
                    <button
                      onClick={() => !isGenerating && setShowFormatDropdown(!showFormatDropdown)}
                      disabled={isGenerating}
                      className="w-full h-12 px-3 py-2 rounded-lg border border-[#E6E6E6] bg-[#FCFCFC] text-sm text-left flex items-center justify-between disabled:cursor-not-allowed"
                    >
                      <span className={audioFormat ? "text-text-primary" : "text-[#BFBFBF]"}>
                        {audioFormat
                          ? audioFormats.find((f) => f.id === audioFormat)?.label
                          : "Select an audio output format below"}
                      </span>
                      <svg
                        className={`w-5 h-5 transition-transform ${
                          showFormatDropdown ? "rotate-180" : ""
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
                    {showFormatDropdown && !isGenerating && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-[#E6E6E6] rounded-lg shadow-lg">
                        {audioFormats.map((format) => (
                          <button
                            key={format.id}
                            onClick={() => {
                              setAudioFormat(format.id);
                              setShowFormatDropdown(false);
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

              {/* Audio Provider */}
              <section className="flex flex-col gap-3 lg:gap-4">
                <label className="text-lg font-bold text-text-heading">
                  Audio Provider
                </label>
                <div className="relative">
                  <button
                    onClick={() => !isGenerating && setShowProviderDropdown(!showProviderDropdown)}
                    disabled={isGenerating}
                    className="w-full h-12 px-3 py-2 rounded-lg border border-[#E6E6E6] bg-[#FCFCFC] text-sm text-left flex items-center justify-between disabled:cursor-not-allowed"
                  >
                    <span className={audioProvider ? "text-text-primary" : "text-[#BFBFBF]"}>
                      {audioProvider
                        ? providers.find((p) => p.id === audioProvider)?.label
                        : "Select a provider below"}
                    </span>
                    <svg
                      className={`w-5 h-5 transition-transform ${
                        showProviderDropdown ? "rotate-180" : ""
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
                  {showProviderDropdown && !isGenerating && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-[#E6E6E6] rounded-lg shadow-lg">
                      {providers.map((provider) => (
                        <button
                          key={provider.id}
                          onClick={() => {
                            setAudioProvider(provider.id);
                            setShowProviderDropdown(false);
                          }}
                          className="w-full px-3 py-2 text-left text-sm text-text-primary hover:bg-[#F5F5F5] first:rounded-t-lg last:rounded-b-lg"
                        >
                          {provider.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* Voice Descriptions */}
              <section className="flex flex-col gap-3 lg:gap-4">
                <Card
                  variant="outlined"
                  padding="md"
                  className="border-[1.5px] border-[#0055FF]"
                >
                  <h3 className="text-lg font-bold text-text-heading mb-4">
                    Voice Descriptions
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {voices.map((voice) => (
                      <div key={voice.id} className="flex flex-col gap-1">
                        <p className="text-base font-medium text-text-heading">
                          {voice.label}
                        </p>
                        <p className="text-sm text-text-secondary">
                          {voice.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </Card>
              </section>
            </div>

            {/* Right Column - Preview */}
            <div className="lg:w-[408px] flex flex-col gap-4">
              {/* Warning Banner (Generating) */}
              {isGenerating && (
                <div className="bg-[#FFEEE5] border border-[rgba(255,100,17,0.5)] rounded-lg px-3.5 py-2">
                  <p className="text-sm text-[#FF6411]">
                    Your scene audios are currently being generated. Please do not alter your selections to avoid termination.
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
                      Your audio file was generated successfully
                    </p>
                  </div>
                  <p className="text-sm text-text-secondary text-center">
                    Generated and merged with {providers.find((p) => p.id === audioProvider)?.label || "provider"} in {generationTime.toFixed(0)} seconds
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
                    Generation Progress ({timeRemaining.toFixed(0)} Minutes Left)
                  </h3>
                  <div className="relative mb-2">
                    <img
                      src={progressBarIcon}
                      alt="Progress"
                      className="w-full h-8"
                    />
                    <div className="flex justify-between text-xs text-text-heading mt-2">
                      <span className={generationProgress >= 0 ? "text-[#0055FF]" : ""}>
                        Generate Scenes
                      </span>
                      <span className={generationProgress >= 1 ? "text-[#0055FF]" : ""}>
                        Generating Audio
                      </span>
                      <span className={generationProgress >= 2 ? "text-[#0055FF]" : ""}>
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
                  className={`border-[1.5px] border-[#0055FF] rounded-lg min-h-[416px] ${
                    isGenerating ? "bg-[#FCFCFC]" : "bg-white"
                  } flex flex-col p-3.5 relative overflow-hidden`}
                >
                  {isGenerating ? (
                    // Loading State - Grid of audio segments
                    <div className="flex flex-col gap-4">
                      <div className="grid grid-cols-3 gap-4">
                        {[0, 1, 2, 3, 4, 5, 6].map((index) => (
                          <div
                            key={index}
                            className={`h-24 rounded border-[1.5px] flex items-center justify-center ${
                              index < generationProgress * 2
                                ? "border-[#14B100] bg-[#E8FFE5]"
                                : "border-[#E6E6E6] bg-[#FCFCFC]"
                            }`}
                          >
                            {index < generationProgress * 2 && (
                              <svg
                                className="w-6 h-6 text-[#14B100]"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : isError ? (
                    // Error State
                    <div className="flex flex-col items-center justify-center gap-2 h-full">
                      <img
                        src={aiIcon}
                        alt="Error"
                        className="w-20 h-20"
                      />
                      <p className="text-sm text-text-secondary text-center">
                        {errorMessage || "Please regenerate your audio."}
                      </p>
                    </div>
                  ) : isSuccess && generatedAudios.length > 0 ? (
                    // Success State - Grid of generated audio segments
                    <div className="flex flex-col gap-4">
                      <div className="grid grid-cols-3 gap-4">
                        {generatedAudios.map((audio, index) => (
                          <div
                            key={index}
                            className="h-24 rounded border-[1.5px] border-[#14B100] bg-[#E8FFE5] flex items-center justify-center relative overflow-hidden"
                          >
                            <svg
                              className="w-6 h-6 text-[#14B100]"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    // Default State
                    <div className="flex flex-col items-center justify-center gap-2 h-full">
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
                        console.log("Download audio");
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
                      Selected Voice
                    </span>
                    <span className="text-sm text-text-heading">
                      {selectedVoice
                        ? voices.find((v) => v.id === selectedVoice)?.label
                        : "Idera"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      Selected Output
                    </span>
                    <span className="text-sm text-text-heading">
                      {audioFormat
                        ? audioFormats.find((f) => f.id === audioFormat)?.label
                        : ".mp3"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      Selected Provider
                    </span>
                    <span className="text-sm text-text-heading">
                      {audioProvider
                        ? providers.find((p) => p.id === audioProvider)?.label
                        : "YarnGPT.ai"}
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

export default TextToSpeech;

