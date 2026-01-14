import React, { useState } from "react";
import { Sidebar, Navbar } from "../components/organisms";
import { Card } from "../components/ui";
import { QuickActionCard, TabNavigation } from "../components/molecules";
// Icons now use exact Figma image URLs for pixel-perfect matching

/**
 * Dashboard Component
 *
 * Main dashboard page - shows different views based on authentication state.
 * Supports both logged-in and not-logged-in states.
 */

export interface DashboardProps {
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

// Icon components - Using Figma image URLs for pixel-perfect matching
// Note: These URLs expire in 7 days. For production, download and host these icons locally.
const iconUrls = {
  puzzle:
    "https://www.figma.com/api/mcp/asset/7faafa2c-c33b-48f1-81ed-2472bc9b582a",
  book: "https://www.figma.com/api/mcp/asset/5a9db65b-75bd-4fe0-8ddd-e478b099697b",
  image:
    "https://www.figma.com/api/mcp/asset/1994bea5-0386-4ca6-86bc-8c7f4aeb0443",
  chat: "https://www.figma.com/api/mcp/asset/72e6ad4f-d777-4faf-af0a-f7d50d89ee1c",
  video:
    "https://www.figma.com/api/mcp/asset/a8b6afe9-71a6-4ff0-81ba-20cda42bf379",
  microphone:
    "https://www.figma.com/api/mcp/asset/42b2d721-5dd2-49c5-9f69-9b9423cf7997",
};

// Version icon URLs for navbar (from Figma)
const versionIconUrl =
  "https://www.figma.com/api/mcp/asset/6a1c1ff6-4772-4df1-b551-6d69c507f894";
const versionDropdownIconUrl =
  "https://www.figma.com/api/mcp/asset/4707ab0f-0537-4b75-a8c1-a5fd325d5eed";

const PuzzleIcon = () => (
  <img src={iconUrls.puzzle} alt="Puzzle" className="w-6 h-6" />
);
const BookIcon = () => (
  <img src={iconUrls.book} alt="Book" className="w-6 h-6" />
);
const ImageIcon = () => (
  <img src={iconUrls.image} alt="Image" className="w-6 h-6" />
);
const ChatIcon = () => (
  <img src={iconUrls.chat} alt="Chat" className="w-6 h-6" />
);
const VideoIcon = () => (
  <img src={iconUrls.video} alt="Video" className="w-6 h-6" />
);
const MicrophoneIcon = () => (
  <img src={iconUrls.microphone} alt="Microphone" className="w-6 h-6" />
);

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

const Dashboard: React.FC<DashboardProps> = ({
  isLoggedIn = false,
  user,
  onLogin,
  onLogout,
  onNavigate,
  currentPath = "/",
}) => {
  const [activeTab, setActiveTab] = useState("Recent");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Icon components for secondary navigation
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

  // Navigation items configuration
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

  // Secondary navigation items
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

  // Quick actions configuration
  const quickActions = [
    {
      icon: <PuzzleIcon />,
      title: "Generate Puzzle",
      description:
        "Create engaging 4-Picture puzzles with AI generated topics and hints.",
      path: "/puzzle",
    },
    {
      icon: <BookIcon />,
      title: "Create Story",
      description:
        "Transform stories into visual narratives with images and videos.",
      path: "/story",
    },
    {
      icon: <ImageIcon />,
      title: "Generate Image",
      description:
        "Create stunning reusable images with multiple styles and providers.",
      path: "/image",
    },
    {
      icon: <ChatIcon />,
      title: "Generate Topic",
      description:
        "Combine images and audio into shareable social media videos",
      path: "/topic",
    },
    {
      icon: <VideoIcon />,
      title: "Generate Video",
      description:
        "Combine images and audio into shareable social media story-like videos.",
      path: "/video",
    },
    {
      icon: <MicrophoneIcon />,
      title: "Text-to-Speech",
      description:
        "Convert text scenes/images and dub videos into natural sounding narrations.",
      path: "/tts",
    },
  ];

  const projectTabs = [
    "Recent",
    "Puzzles",
    "Stories",
    "Videos",
    "Images",
    "Text-to-Speech",
  ];

  const handleQuickAction = (path: string) => {
    onNavigate?.(path);
  };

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
        versionIconUrl={versionIconUrl}
        versionDropdownIconUrl={versionDropdownIconUrl}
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

      {/* Main Content - Exact Figma: bg-white, positioned after sidebar */}
      <div className="lg:ml-64 pt-14 lg:pt-16 bg-white min-h-screen">
        <div className="px-5 pt-4 lg:px-8 lg:pt-6">
          {/* Welcome Section - Mobile: text-[20px] title, text-[14px] description, Desktop: text-[24px] title, text-[16px] description */}
          <div className="mb-0">
            <h1 className="text-xl font-bold text-text-heading leading-none mb-1 lg:text-2xl">
              Welcome Back
            </h1>
            <p className="text-sm text-text-secondary leading-normal lg:text-base">
              Generate visual puzzles, stories, images and transform your idea
              into engaging content ready for social media.
            </p>
          </div>

          {/* Quick Actions Section - Mobile: 2 columns, smaller cards, Desktop: 3 columns */}
          <div className="bg-[#FCFCFC] rounded-xl mt-4 lg:mt-6 mb-6 lg:mb-8">
            <div className="p-3">
              <h2 className="text-lg font-bold text-text-heading leading-normal lg:text-xl">
                Quick Actions
              </h2>
              {/* Content starts 40px below title (52px - 12px = 40px) */}
              <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
                {quickActions.map((action, index) => (
                  <QuickActionCard
                    key={index}
                    icon={action.icon}
                    title={action.title}
                    description={action.description}
                    onAction={() => handleQuickAction(action.path)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Your Projects Section - Exact Figma: gap-[12px] between title and tabs, left-[32px] top-[553px] */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-text-heading leading-normal">
                Your Projects
              </h2>
              {/* Mobile: "Recent Projects" button, Desktop: "Browse All" */}
              <button className="lg:flex hidden items-center gap-1 text-sm text-text-primary hover:text-text-heading transition-colors">
                <span>Browse All</span>
                <svg
                  className="w-4 h-4 rotate-180"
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
              <button className="lg:hidden flex items-center gap-3 border border-[#F2F2F2] rounded-full px-3 py-1.5 text-xs text-[#999]">
                <span>Recent Projects</span>
                <svg
                  className="w-2.5 h-2.5 rotate-90"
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

            {/* Tab Navigation - Hidden on mobile, shown on desktop */}
            <div className="hidden lg:block">
              <TabNavigation
                tabs={projectTabs}
                activeTab={activeTab}
                onTabChange={setActiveTab}
              />
            </div>

            {/* Projects Content */}
            {isLoggedIn ? (
              <Card variant="default" padding="lg" className="mt-4">
                <p className="text-text-secondary text-center py-8">
                  Projects will appear here
                </p>
              </Card>
            ) : (
              <div className="border border-[#F2F2F2] rounded-xl mt-4 h-[192px] flex items-center justify-center">
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="w-11 h-11 rounded-full bg-[#E6E6E6] flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-text-muted"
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
                  </div>
                  <p className="text-sm text-text-secondary text-center leading-normal">
                    Please{" "}
                    <button
                      onClick={onLogin}
                      className="text-[#0055FF] hover:underline font-normal"
                    >
                      Login
                    </button>{" "}
                    to see your projects.
                  </p>
                </div>
              </div>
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

export default Dashboard;
