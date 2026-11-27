import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  LayoutDashboard,
  LogOut,
  Pencil,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

type NavItem = {
  to: string;
  label: string;
  icon: LucideIcon;
  badgeColor: string;
};

type NavGroup = {
  heading: string;
  items: NavItem[];
};

type SidebarProps = {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
};

export function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile }: SidebarProps) {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const isStudent = user?.role === 'STUDENT';

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const groups: NavGroup[] = [
    {
      heading: isStudent ? 'My Adventure' : 'Overview',
      items: [
        {
          to: '/dashboard',
          label: 'Dashboard',
          icon: LayoutDashboard,
          badgeColor: 'bg-indigo-100 text-[#635bdb]',
        },
      ],
    },
    {
      heading: isStudent ? 'Learning Zone' : 'Workspace',
      items: [
        {
          to: '/documents',
          label: 'Documents',
          icon: BookOpen,
          badgeColor: 'bg-sky-100 text-sky-600',
        },
        {
          to: '/exercises',
          label: 'Bài tập',
          icon: Pencil,
          badgeColor: 'bg-violet-100 text-violet-600',
        },
        {
          to: '/exercise-history',
          label: 'Lịch sử làm bài',
          icon: Clock,
          badgeColor: 'bg-emerald-100 text-emerald-600',
        },
        {
          to: '/leaderboard',
          label: 'Bảng xếp hạng',
          icon: Trophy,
          badgeColor: 'bg-amber-100 text-amber-600',
        },
        {
          to: '/profile',
          label: 'Huy hiệu & Hồ sơ',
          icon: Award,
          badgeColor: 'bg-pink-100 text-pink-600',
        },
      ],
    },
    ...(user?.role === 'ADMIN'
      ? [
          {
            heading: 'Administration',
            items: [
              {
                to: '/users',
                label: 'Users & Roles',
                icon: Users,
                badgeColor: 'bg-indigo-100 text-[#635bdb]',
              },
            ],
          },
        ]
      : []),
  ];

  const handleLogout = () => {
    onCloseMobile();
    logout();
    navigate('/login');
  };

  const renderSidebarBody = (isMobile: boolean) => {
    const isCollapsed = !isMobile && collapsed;

    return (
      <div className="flex h-full flex-col bg-white">
        {/* Brand Header */}
        <div
          className={`flex h-[72px] shrink-0 items-center border-b border-[var(--color-border)] ${
            isCollapsed ? 'justify-center px-3' : 'justify-between px-5'
          }`}
        >
          <NavLink
            to="/dashboard"
            onClick={isMobile ? onCloseMobile : undefined}
            className="flex min-w-0 items-center gap-3 focus:outline-none"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#635bdb] via-[#7c3aed] to-[#ec4899] text-white shadow-sm shadow-indigo-500/25">
              <Sparkles size={19} strokeWidth={2.2} />
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <div className="truncate font-display text-[15px] font-bold tracking-tight text-[var(--color-text-primary)]">
                  Grow Brighter
                </div>
                <div className="truncate text-[11px] font-medium text-[var(--color-text-secondary)]">
                  Bright English Portal
                </div>
              </div>
            )}
          </NavLink>

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="rounded-xl p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635bdb]"
            >
              <X size={18} />
            </button>
          ) : (
            !isCollapsed && (
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Collapse sidebar"
                title="Collapse sidebar"
                className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635bdb]"
              >
                <ChevronLeft size={16} />
              </button>
            )
          )}
        </div>

        {/* Expand button when collapsed */}
        {isCollapsed && (
          <div className="flex justify-center pt-3">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--color-border)] bg-slate-50/70 text-slate-500 transition hover:bg-[#f0efff] hover:text-[#635bdb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635bdb]"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        )}

        {/* Navigation Groups */}
        <nav aria-label="Primary navigation" className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
          {groups.map((group) => (
            <div key={group.heading}>
              {!isCollapsed ? (
                <div className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  {group.heading}
                </div>
              ) : (
                <div className="mx-3 mb-2 border-t border-slate-100" />
              )}
              <div className="space-y-1">
                {group.items.map(({ to, label, icon: Icon, badgeColor }) => (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={isMobile ? onCloseMobile : undefined}
                    title={isCollapsed ? label : undefined}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[13.5px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635bdb] ${
                        isCollapsed ? 'justify-center px-2' : ''
                      } ${
                        isActive
                          ? 'bg-gradient-to-r from-[#f0efff] to-[#f7f5ff] font-semibold text-[#5146c8] shadow-xs'
                          : 'font-medium text-[var(--color-text-secondary)] hover:bg-slate-100/80 hover:text-[var(--color-text-primary)]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && !isCollapsed && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-1/2 h-5 w-[3.5px] -translate-y-1/2 rounded-r-full bg-[#635bdb]"
                          />
                        )}
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                            isActive || isStudent ? badgeColor : 'bg-slate-100 text-slate-500 group-hover:text-slate-700'
                          }`}
                        >
                          <Icon size={15} strokeWidth={isActive ? 2.2 : 1.9} />
                        </span>
                        {!isCollapsed && (
                          <span className="truncate transition-transform duration-200 group-hover:translate-x-0.5">
                            {label}
                          </span>
                        )}

                        {isCollapsed && (
                          <span
                            role="tooltip"
                            className="pointer-events-none absolute left-full z-50 ml-3 hidden whitespace-nowrap rounded-xl bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white shadow-lg group-hover:block"
                          >
                            {label}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer / Account Summary & Sign Out */}
        <div className="border-t border-[var(--color-border)] p-3">
          {!isCollapsed && user && (
            <div className="mb-2.5 flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#f7f7fc] to-[#f0efff]/60 px-3 py-2.5">
              <ShieldCheck size={15} className="shrink-0 text-[#635bdb]" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-semibold text-slate-700">{user.fullName}</div>
                <div className="text-[11px] font-medium text-slate-400">{user.role} workspace</div>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? 'Sign out' : undefined}
            className={`group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-[13.5px] font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635bdb] ${
              isCollapsed ? 'justify-center px-2' : ''
            }`}
          >
            <LogOut size={17} strokeWidth={1.85} className="shrink-0 text-slate-400 group-hover:text-red-500" />
            {!isCollapsed && <span>Sign out</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      <aside
        className={`hidden shrink-0 border-r border-[var(--color-border)] bg-white transition-[width] duration-200 ease-out lg:sticky lg:top-0 lg:block lg:h-screen ${
          collapsed ? 'w-[80px]' : 'w-[264px]'
        }`}
      >
        {renderSidebarBody(false)}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-[276px] max-w-[85vw] border-r border-[var(--color-border)] bg-white shadow-2xl">
            {renderSidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
}
