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

// Icon components - SVG icons for sidebar navigation (w-4 h-4 to match ImageGenerator)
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
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const ImageIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const ChatIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

const VideoIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const MicrophoneIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
  </svg>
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
