import React, { useState } from "react";
import { Sidebar, Navbar } from "../components/organisms";
import { Button, Card } from "../components/ui";

/**
 * Profile Component
 *
 * User profile page showing stats, usage, and account management.
 * Includes TikTok account linking functionality.
 */

export interface ProfileProps {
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
    email?: string;
    memberSince?: string;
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

const Profile: React.FC<ProfileProps> = ({
  user,
  onLogin,
  onLogout,
  onNavigate,
  currentPath = "/profile",
}) => {
  const [activeTab, setActiveTab] = useState<"overall" | "projects" | "billing" | "settings">("overall");
  const [showTikTokModal, setShowTikTokModal] = useState(false);
  const [tiktokUrl, setTiktokUrl] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<string>("Recent");
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>("");
  const [selectedDuration, setSelectedDuration] = useState<string>("");

  // Mock stats data
  const allTimeStats = {
    puzzles: 40,
    stories: 12,
    images: 123,
    videos: 3,
  };

  const monthlyUsage = {
    monthlyLimit: { current: 6, max: 12 },
    imageGeneration: { current: 3, max: 4 },
    videoGeneration: { current: 4, max: 5 },
    storyGeneration: { current: 4, max: 5 },
  };

  // Icon components for navigation (matching Dashboard)
  const PuzzleIcon = () => (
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
        d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"
      />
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

  // Navigation items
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

  // Secondary navigation items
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

  const handleLinkTikTok = () => {
    if (!tiktokUrl.trim()) {
      alert("Please enter a TikTok profile URL.");
      return;
    }
    // TODO: Implement TikTok linking
    console.log("Linking TikTok:", tiktokUrl);
    setShowTikTokModal(false);
    setTiktokUrl("");
    alert("TikTok account linked successfully!");
  };

  const CalendarIcon = () => (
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
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  );

  const LinkIcon = () => (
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
        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
      />
    </svg>
  );

  const CloseIcon = () => (
    <svg
      className="w-6 h-6"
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
        <div className="px-5 pt-6 lg:px-8 lg:pt-6 max-w-7xl mx-auto">
          {/* Profile Banner */}
          <div className="relative mb-6">
            {/* Blue Banner Section - Only the blue background with GrifosAI text */}
            <div className="relative h-[104px] rounded-t-xl overflow-hidden">
              <div className="absolute inset-0 bg-[#0055FF]"></div>
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <p className="text-[96px] font-bold text-[#E5EEFF] opacity-20 select-none whitespace-nowrap">
                  GrifosAI GrifosAI GrifosAI
                </p>
              </div>
            </div>

            {/* Avatar - Positioned absolutely to overlap blue banner and extend into white area */}
            <div className="absolute left-5 lg:left-10 top-8 z-10">
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white bg-white">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#54C2EC] to-[#8D49F9] flex items-center justify-center text-white text-4xl font-bold">
                    {user?.name?.[0]?.toUpperCase() || "U"}
                  </div>
                )}
              </div>
            </div>

            {/* White Content Section - User info and buttons, positioned below blue banner */}
            <div className="bg-white rounded-b-xl pt-20 pb-4 px-5 lg:px-10">
              <div className="flex items-start justify-between">
                <div className="flex-1 flex flex-col gap-1 ml-44">
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl font-bold text-text-heading">
                      {user?.name || "Patrick Surtain"}
                    </h1>
                    <span className="px-2 py-1 rounded-full border border-[#0055FF] bg-white text-xs text-text-secondary">
                      {user?.plan || "Grifos-Free"}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary">
                    {user?.email || "patricksurtain2nd@gmail.com"}
                  </p>
                  <div className="flex items-center gap-1 text-sm text-text-secondary">
                    <CalendarIcon />
                    <span>
                      member since {user?.memberSince || "Jan, 2026"}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowTikTokModal(true)}
                    className="px-3 py-2 rounded-lg border-[1.5px] border-[#F2F2F2] bg-white flex items-center gap-2 text-sm font-medium text-text-heading hover:bg-[#F5F5F5] transition-colors"
                  >
                    <LinkIcon />
                    <span>Link Tiktok</span>
                  </button>
                  <Button
                    variant="primary"
                    onClick={() => setShowUpgradeModal(true)}
                    className="px-4 py-2"
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                    Upgrade Plan
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-8 border-b border-[#F2F2F2] bg-[#FCFCFC] mb-6">
            <button
              onClick={() => setActiveTab("overall")}
              className={`px-5 py-2 text-sm font-medium transition-colors ${
                activeTab === "overall"
                  ? "text-[#0055FF] border-b-[1.5px] border-[#0055FF]"
                  : "text-[#BFBFBF]"
              }`}
            >
              Overall
            </button>
            <button
              onClick={() => setActiveTab("projects")}
              className={`px-5 py-2 text-sm font-medium transition-colors ${
                activeTab === "projects"
                  ? "text-[#0055FF] border-b-[1.5px] border-[#0055FF]"
                  : "text-[#BFBFBF]"
              }`}
            >
              Your Projects
            </button>
            <button
              onClick={() => setActiveTab("billing")}
              className={`px-5 py-2 text-sm font-medium transition-colors ${
                activeTab === "billing"
                  ? "text-[#0055FF] border-b-[1.5px] border-[#0055FF]"
                  : "text-[#BFBFBF]"
              }`}
            >
              Plans & Billing
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`px-5 py-2 text-sm font-medium transition-colors ${
                activeTab === "settings"
                  ? "text-[#0055FF] border-b-[1.5px] border-[#0055FF]"
                  : "text-[#BFBFBF]"
              }`}
            >
              Account Settings
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === "overall" && (
            <div className="space-y-6">
              {/* Monthly Usage Stats */}
              <section>
                <h2 className="text-lg font-semibold text-text-heading mb-4">
                  Monthly Usage Stats
                </h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-text-secondary">
                        Monthly Limit
                      </span>
                      <span className="text-sm font-medium text-text-heading">
                        {monthlyUsage.monthlyLimit.current}/{monthlyUsage.monthlyLimit.max} credits
                      </span>
                    </div>
                    <div className="relative h-2 bg-[#F2F2F2] rounded-full overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#0055FF] rounded-full"
                        style={{
                          width: `${(monthlyUsage.monthlyLimit.current / monthlyUsage.monthlyLimit.max) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-text-secondary">
                        Image Generation
                      </span>
                      <span className="text-sm font-medium text-text-heading">
                        {monthlyUsage.imageGeneration.current}/{monthlyUsage.imageGeneration.max} credits
                      </span>
                    </div>
                    <div className="relative h-2 bg-[#F2F2F2] rounded-full overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#0055FF] rounded-full"
                        style={{
                          width: `${(monthlyUsage.imageGeneration.current / monthlyUsage.imageGeneration.max) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-text-secondary">
                        Video Generation
                      </span>
                      <span className="text-sm font-medium text-text-heading">
                        {monthlyUsage.videoGeneration.current}/{monthlyUsage.videoGeneration.max} credits
                      </span>
                    </div>
                    <div className="relative h-2 bg-[#F2F2F2] rounded-full overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#0055FF] rounded-full"
                        style={{
                          width: `${(monthlyUsage.videoGeneration.current / monthlyUsage.videoGeneration.max) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-text-secondary">
                        Story Generation
                      </span>
                      <span className="text-sm font-medium text-text-heading">
                        {monthlyUsage.storyGeneration.current}/{monthlyUsage.storyGeneration.max} credits
                      </span>
                    </div>
                    <div className="relative h-2 bg-[#F2F2F2] rounded-full overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#0055FF] rounded-full"
                        style={{
                          width: `${(monthlyUsage.storyGeneration.current / monthlyUsage.storyGeneration.max) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* All Time Stats */}
              <section>
                <h2 className="text-lg font-semibold text-text-heading mb-4">
                  All Time Stats
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card variant="outlined" padding="md" className="border-[1.5px] border-[#F2F2F2]">
                    <div className="flex items-center gap-2 mb-4">
                      <PuzzleIcon />
                      <span className="text-sm font-medium text-text-secondary">
                        Puzzles Generated
                      </span>
                    </div>
                    <p className="text-[32px] font-bold text-text-heading">
                      {allTimeStats.puzzles}
                    </p>
                  </Card>
                  <Card variant="outlined" padding="md" className="border-[1.5px] border-[#F2F2F2]">
                    <div className="flex items-center gap-2 mb-4">
                      <BookIcon />
                      <span className="text-sm font-medium text-text-secondary">
                        Stories Generated
                      </span>
                    </div>
                    <p className="text-[32px] font-bold text-text-heading">
                      {allTimeStats.stories}
                    </p>
                  </Card>
                  <Card variant="outlined" padding="md" className="border-[1.5px] border-[#F2F2F2]">
                    <div className="flex items-center gap-2 mb-4">
                      <ImageIcon />
                      <span className="text-sm font-medium text-text-secondary">
                        Images Generated
                      </span>
                    </div>
                    <p className="text-[32px] font-bold text-text-heading">
                      {allTimeStats.images}
                    </p>
                  </Card>
                  <Card variant="outlined" padding="md" className="border-[1.5px] border-[#F2F2F2]">
                    <div className="flex items-center gap-2 mb-4">
                      <VideoIcon />
                      <span className="text-sm font-medium text-text-secondary">
                        Videos Generated
                      </span>
                    </div>
                    <p className="text-[32px] font-bold text-text-heading">
                      {allTimeStats.videos}
                    </p>
                  </Card>
                </div>
              </section>

              {/* Upgrade Prompt */}
              <Card
                variant="outlined"
                padding="md"
                className="bg-[#FCFCFC] border-[1.5px] border-[#E6E6E6]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#54C2EC] to-[#8D49F9] flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-base font-semibold text-text-heading">
                        Need more Capacity?
                      </p>
                      <p className="text-sm text-text-secondary">
                        Upgrade to Pro for increased limits
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="primary"
                    onClick={() => onNavigate?.("/upgrade")}
                  >
                    Upgrade to Pro
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-6">
              <div className="flex flex-col gap-3">
                <h2 className="text-xl font-bold text-text-heading">Your Projects</h2>
                {/* Filter Tabs */}
                <div className="flex gap-2 border-[1.5px] border-[#F2F2F2] rounded-lg bg-[#FCFCFC] p-1 overflow-x-auto">
                  {["Recent", "Puzzles", "Stories", "Videos", "Images", "Text-to-Speech"].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setProjectFilter(filter)}
                      className={`px-6 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                        projectFilter === filter
                          ? "bg-white text-text-heading shadow-[inset_0px_-2px_4px_0px_rgba(30,30,30,0.08)]"
                          : "text-text-secondary hover:text-text-heading"
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              {/* Project Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Mock project data - in real app, this would come from props or API */}
                {[
                  {
                    id: 1,
                    name: "A well flowing river 4K",
                    type: "Image",
                    date: "4 days ago",
                    hasTiktok: true,
                    status: null,
                    filter: "Recent",
                  },
                  {
                    id: 2,
                    name: "Rwandan Genocide",
                    type: "Puzzle",
                    date: "2 days ago",
                    hasTiktok: false,
                    status: "Processing",
                    hint: "Hint: Futuristic Tech-Related Field",
                    filter: "Recent",
                  },
                  {
                    id: 3,
                    name: "Mathematics Puzzle",
                    type: "Video",
                    date: "5 days ago",
                    hasTiktok: true,
                    status: null,
                    filter: "Recent",
                  },
                  {
                    id: 4,
                    name: "Rwandan Genocide",
                    type: "Puzzle",
                    date: "2 days ago",
                    hasTiktok: true,
                    status: null,
                    hint: "Hint: Futuristic Tech-Related Field",
                    filter: "Puzzles",
                  },
                  {
                    id: 5,
                    name: "Mathematics Puzzle",
                    type: "Video",
                    date: "5 days ago",
                    hasTiktok: false,
                    status: "Processing",
                    filter: "Videos",
                  },
                  {
                    id: 6,
                    name: "A well flowing river 4K",
                    type: "Image",
                    date: "4 days ago",
                    hasTiktok: false,
                    status: "Processing",
                    filter: "Images",
                  },
                ]
                  .filter((project) => {
                    if (projectFilter === "Recent") {
                      return project.filter === "Recent";
                    }
                    // Map filter names to project types
                    const typeMap: { [key: string]: string } = {
                      Puzzles: "Puzzle",
                      Stories: "Story",
                      Videos: "Video",
                      Images: "Image",
                      "Text-to-Speech": "Text-to-Speech",
                    };
                    return project.type === typeMap[projectFilter] || project.type === projectFilter;
                  })
                  .map((project) => (
                  <Card
                    key={project.id}
                    variant="outlined"
                    padding="none"
                    className="border-[1.5px] border-[#F2F2F2] rounded-xl overflow-hidden bg-[#F2F2F2] hover:shadow-lg transition-shadow"
                  >
                    {/* Project Preview */}
                    <div className="relative h-[132px] bg-white rounded-t-xl overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#E5EEFF] to-[#EEE5FF] flex items-center justify-center">
                        <div className="text-4xl font-bold text-text-heading opacity-20">
                          {project.type[0]}
                        </div>
                      </div>
                      {/* Type Badge */}
                      <div
                        className={`absolute top-6 right-6 px-2 py-1 rounded-full text-xs font-normal ${
                          project.type === "Image"
                            ? "bg-[#EEE5FF] text-[#9360FF]"
                            : project.type === "Puzzle"
                            ? "bg-[#E5EEFF] text-[#0055FF]"
                            : project.type === "Video"
                            ? "bg-[#FFEEE5] text-[#FF6411]"
                            : "bg-[#E5EEFF] text-[#0055FF]"
                        }`}
                      >
                        {project.type}
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-3 bg-white">
                      <div className="flex items-start gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#54C2EC] to-[#8D49F9] flex-shrink-0"></div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-text-heading truncate">
                            {project.name}
                          </h3>
                          <p className="text-xs text-text-secondary mt-1">
                            Last Viewed {project.date}
                          </p>
                        </div>
                        {project.hasTiktok && (
                          <div className="flex-shrink-0">
                            <svg
                              className="w-5 h-5 text-text-heading"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                            </svg>
                          </div>
                        )}
                      </div>
                      {project.status && (
                        <div className="flex items-center gap-1 mt-2">
                          <div className="w-2 h-2 rounded-full bg-[#14B100]"></div>
                          <span className="text-xs font-medium text-[#14B100]">
                            {project.status}
                          </span>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "billing" && (
            <div className="space-y-6">
              <div className="flex flex-col gap-2">
                <h2 className="text-lg font-semibold text-text-heading">Available Plans</h2>
                {/* Warning Banner */}
                <div className="bg-[#FFEEE5] border border-[rgba(255,100,17,0.5)] rounded-lg px-4 py-2 flex items-center gap-2">
                  <svg
                    className="w-6 h-6 text-[#FF6411] flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p className="text-sm font-medium text-[#FF6411]">
                    You are currently on our free plan. Please upgrade to enjoy increased capacity and more features.
                  </p>
                </div>
              </div>

              {/* Plan Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    name: "Starter Plan",
                    planName: "Grifos-Lite",
                    price: "$12/month",
                    description:
                      "Includes 40 credits per month, Standard TTS voices, Standard image quality, 60s limit on videos and watermarked outputs.",
                  },
                  {
                    name: "Creators Plan",
                    planName: "Grifos-Pro",
                    price: "$29/month",
                    description:
                      "Includes 120 credits per month, Premium TTS voices, fast rendering, team access, HD image quality, commercial usage and no watermarks.",
                  },
                  {
                    name: "Business Plan",
                    planName: "Grifos-Premium",
                    price: "$79/month",
                    description:
                      "Includes 400 credits per month, Ultra-realistic TTS voices, priority rendering, team access, highest image quality, brand voice presets and commercial licensing.",
                  },
                ].map((plan, index) => (
                  <Card
                    key={index}
                    variant="outlined"
                    padding="md"
                    className="border border-[#F2F2F2] bg-[#FCFCFC] rounded-xl relative h-[164px] overflow-hidden"
                  >
                    <div className="absolute top-3 right-3 bg-[#E5EEFF] px-4 py-1 rounded-lg z-10">
                      <p className="text-base font-semibold text-[#0055FF] whitespace-nowrap">{plan.price}</p>
                    </div>
                    <div className="pr-28 h-full flex flex-col">
                      <div className="mb-2 flex-shrink-0">
                        <h3 className="text-base font-semibold text-text-heading mb-1">
                          {plan.name}
                        </h3>
                        <p className="text-sm text-text-secondary">{plan.planName}</p>
                      </div>
                      <p 
                        className="text-sm text-text-heading leading-relaxed overflow-hidden flex-1"
                        style={{
                          display: '-webkit-box',
                          WebkitLineClamp: 4,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {plan.description}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div>
              <p className="text-text-secondary">Account settings will appear here.</p>
            </div>
          )}
        </div>
      </div>

      {/* Upgrade Plan Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card
            variant="outlined"
            padding="lg"
            className="bg-white rounded-2xl w-full max-w-[520px] relative"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text-heading">Upgrade Plan</h2>
              <button
                onClick={() => {
                  setShowUpgradeModal(false);
                  setSelectedPlan("");
                  setSelectedDuration("");
                }}
                className="text-text-secondary hover:text-text-heading transition-colors"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="space-y-4">
              {/* Plan Selection */}
              <div>
                <label className="text-base font-semibold text-text-heading mb-2 block">
                  Select a Plan
                </label>
                <div className="relative">
                  <select
                    value={selectedPlan}
                    onChange={(e) => setSelectedPlan(e.target.value)}
                    className="w-full h-12 px-3 rounded-lg border border-[#E6E6E6] bg-[#FCFCFC] text-sm text-text-heading focus:outline-none focus:border-[#0055FF] appearance-none pr-10"
                  >
                    <option value="">Select a plan below</option>
                    <option value="starter">Starter Plan (Grifos-Lite) - $12/month</option>
                    <option value="creators">Creators Plan (Grifos-Pro) - $29/month</option>
                    <option value="business">Business Plan (Grifos-Premium) - $79/month</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg
                      className="w-5 h-5 text-text-secondary rotate-90"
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
                  </div>
                </div>
              </div>

              {/* Duration Selection */}
              <div>
                <label className="text-base font-semibold text-text-heading mb-2 block">
                  Select a duration
                </label>
                <div className="relative">
                  <select
                    value={selectedDuration}
                    onChange={(e) => setSelectedDuration(e.target.value)}
                    className="w-full h-12 px-3 rounded-lg border border-[#E6E6E6] bg-[#FCFCFC] text-sm text-text-heading focus:outline-none focus:border-[#0055FF] appearance-none pr-10"
                  >
                    <option value="">Select a duration below</option>
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg
                      className="w-5 h-5 text-text-secondary rotate-90"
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
                  </div>
                </div>
              </div>

              {/* Payment Summary */}
              {selectedPlan && selectedDuration && (
                <div className="bg-[#E5EEFF] border border-[rgba(0,85,255,0.5)] rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Plan:</span>
                    <span className="font-medium text-text-heading">
                      {selectedPlan === "starter"
                        ? "Starter Plan (Grifos-Lite)"
                        : selectedPlan === "creators"
                        ? "Creators Plan (Grifos-Pro)"
                        : "Business Plan (Grifos-Premium)"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Duration:</span>
                    <span className="font-medium text-text-heading capitalize">
                      {selectedDuration}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Amount to Pay:</span>
                    <span className="font-medium text-text-heading">
                      $
                      {selectedPlan === "starter"
                        ? "12"
                        : selectedPlan === "creators"
                        ? "29"
                        : "79"}
                    </span>
                  </div>
                </div>
              )}

              {/* Proceed Button */}
              <Button
                variant="primary"
                onClick={() => {
                  if (!selectedPlan || !selectedDuration) {
                    alert("Please select both a plan and duration.");
                    return;
                  }
                  // TODO: Implement payment processing
                  alert("Redirecting to payment...");
                  setShowUpgradeModal(false);
                }}
                className="w-full"
                disabled={!selectedPlan || !selectedDuration}
              >
                Proceed to Pay $
                {selectedPlan === "starter"
                  ? "12"
                  : selectedPlan === "creators"
                  ? "29"
                  : selectedPlan === "business"
                  ? "79"
                  : "0"}
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* TikTok Link Modal */}
      {showTikTokModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card
            variant="outlined"
            padding="lg"
            className="bg-white rounded-2xl w-full max-w-[520px] relative"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text-heading">
                Link a Tiktok Account
              </h2>
              <button
                onClick={() => {
                  setShowTikTokModal(false);
                  setTiktokUrl("");
                }}
                className="text-text-secondary hover:text-text-heading transition-colors"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-lg font-semibold text-text-heading mb-2 block">
                  Tiktok Profile
                </label>
                <input
                  type="text"
                  value={tiktokUrl}
                  onChange={(e) => setTiktokUrl(e.target.value)}
                  placeholder="Enter a URL of your tiktok profile."
                  className="w-full h-12 px-3 rounded-lg border border-[#E6E6E6] bg-white text-sm text-text-primary placeholder:text-[#BFBFBF] focus:outline-none focus:border-[#0055FF]"
                />
              </div>
              <div className="flex justify-end">
                <Button
                  variant="primary"
                  onClick={handleLinkTikTok}
                  className="px-4 py-2"
                >
                  Link Account
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Profile;

