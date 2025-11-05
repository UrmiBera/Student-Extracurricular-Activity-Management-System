import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, Calendar, BookOpen, Settings, UserCircle } from "lucide-react";

interface NavigationProps {
  variant?: "header" | "sidebar";
}

export const Navigation = ({ variant = "header" }: NavigationProps) => {
  const navItems = [
    { to: "/", label: "Home", icon: GraduationCap },
    { to: "/activities", label: "Activities", icon: BookOpen },
    { to: "/events", label: "Events", icon: Calendar },
    { to: "/student-portal", label: "Student Portal", icon: UserCircle },
    { to: "/admin", label: "Admin Portal", icon: Settings },
  ];

  if (variant === "sidebar") {
    return (
      <nav className="flex flex-col space-y-2 p-4">
        {navItems.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to}>
            <Button variant="navigation" className="w-full justify-start">
              <Icon className="mr-2 h-4 w-4" />
              {label}
            </Button>
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            EduConnect
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-2">
          {navItems.slice(1).map(({ to, label }) => (
            <Link key={to} to={to}>
              <Button variant="ghost" size="sm">
                {label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-2">
          <Link to="/student-portal">
            <Button variant="student" size="sm">
              Student Login
            </Button>
          </Link>
          <Link to="/admin">
            <Button variant="admin" size="sm">
              Admin
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};