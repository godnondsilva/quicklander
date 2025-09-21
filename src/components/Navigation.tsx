import { Link, useLocation } from "react-router-dom";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeDropdown } from "@/components/ThemeDropdown";

export function Navigation() {
  const location = useLocation();

  const navItems = [
    { path: "/generate", label: "Generate" },
    { path: "/templates", label: "Templates" },
  ];

  return (
    <nav className="flex items-center justify-between w-full max-w-7xl mx-auto px-4">
      {/* Left side - Logo and brand */}
      <Link to="/" className="flex items-center space-x-2">
        <Zap className="h-6 w-6" />
        <span className="text-xl font-semibold">Quicklander</span>
      </Link>

      {/* Right side - Navigation links and theme dropdown */}
      <div className="flex items-center space-x-6">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "text-sm font-medium transition-colors hover:text-foreground/80",
              location.pathname === item.path
                ? "text-foreground"
                : "text-foreground/60",
            )}
          >
            {item.label}
          </Link>
        ))}
        <ThemeDropdown />
      </div>
    </nav>
  );
}
