import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Users,
  GraduationCap,
  BookOpen,
  PlusSquare,
  Layers3,
  Shield,
  ChevronDown,
  UserCog,
} from "lucide-react";

const MENU = [
  {
    title: "Users",
    icon: <Users className="h-4 w-4" />,
    items: [
      {
        to: "/teachers",
        label: "Teachers",
        icon: <GraduationCap className="h-4 w-4" />,
      },
      {
        to: "/students",
        label: "Students",
        icon: <Users className="h-4 w-4" />,
      },
      { to: "/admin", label: "Admin", icon: <UserCog className="h-4 w-4" /> },
    ],
  },
  {
    title: "Course Management",
    icon: <BookOpen className="h-4 w-4" />,
    items: [
      {
        to: "/courses",
        label: "All Courses",
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        to: "/addCourses",
        label: "Add Course",
        icon: <PlusSquare className="h-4 w-4" />,
      },
      {
        to: "/courseCategories",
        label: "Categories",
        icon: <Layers3 className="h-4 w-4" />,
      },
      {
        to: "/addCourseCategories",
        label: "Add Category",
        icon: <PlusSquare className="h-4 w-4" />,
      },
    ],
  },
  {
    title: "Mentors",
    icon: <Shield className="h-4 w-4" />,
    items: [
      {
        to: "/mentors",
        label: "All Mentors",
        icon: <Shield className="h-4 w-4" />,
      },
      {
        to: "/addMentor",
        label: "Add Mentor",
        icon: <PlusSquare className="h-4 w-4" />,
      },
    ],
  },
];

const Sidebar = () => {
  const [open, setOpen] = useState({
    Users: true,
    "Course Management": true,
    Mentors: true,
  });

  return (
    <aside className="w-78 px-3 min-h-[85vh] bg-white/90 backdrop-blur border border-gray-300 rounded-md p-3 shadow-sm">
      <style>{`
        :root{
          --brand-1:#F79952; /* cyan */
          --brand-2:#41BFB8; /* indigo */
          --brand-3:#F79952; /* pink */
        }
      `}</style>

      {/* Brand */}
      <Link to='/'>
        <div
          className="mb-3 rounded-2xl p-4 text-white"
          style={{
            background:
              "linear-gradient(135deg, var(--brand-1), var(--brand-2))",
          }}
        >
          <div className="text-xs/4 opacity-90">Dashboard</div>
          <div className="text-lg font-semibold tracking-wide">
            Bdcalling Academy
          </div>
        </div>
      </Link>

      {/* Groups */}
      <nav className="space-y-2">
        {MENU.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-gray-300  bg-white overflow-hidden"
          >
            <button
              onClick={() =>
                setOpen((s) => ({ ...s, [group.title]: !s[group.title] }))
              }
              className="w-full flex items-center justify-between px-3 py-2 text-sm font-semibold hover:bg-gray-50"
            >
              <span className="flex items-center gap-2">
                <span className="opacity-70">{group.icon}</span>
                {group.title}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  open[group.title] ? "rotate-180" : ""
                }`}
              />
            </button>

            {open[group.title] && (
              <div className="px-2 pb-2">
                {group.items.map((it) => (
                  <NavLink
                    key={it.to}
                    to={it.to}
                    className={({ isActive }) =>
                      `group relative w-full flex items-center gap-3 px-3 py-2 my-1 rounded-xl text-sm transition ${
                        isActive
                          ? "text-white shadow-sm"
                          : "text-gray-700 hover:bg-gray-50"
                      }`
                    }
                    style={({ isActive }) =>
                      isActive
                        ? {
                            background:
                              "linear-gradient(135deg, var(--brand-1), var(--brand-2), var(--brand-3))",
                          }
                        : undefined
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`absolute left-0 top-1/2 -translate-y-1/2 h-8 rounded-r-full transition-all ${
                            isActive ? "w-1 bg-white/80" : "w-0"
                          }`}
                        />
                        <span
                          className={`opacity-90 ${
                            isActive ? "opacity-100" : ""
                          }`}
                        >
                          {it.icon}
                        </span>
                        <span className="truncate">{it.label}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer mini profile */}
      <div className="mt-3 p-3 rounded-2xl border border-[#41BFB8] bg-white">
        <div className="text-xs text-gray-500">Logged in as</div>
        <div className="text-sm font-medium">admin@bdcalling.com</div>
      </div>
    </aside>
  );
};

export default Sidebar;
