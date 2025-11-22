"use client";
import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

const ThemeSwitcher = ({
  className,
  showText = false,
}: {
  className?: string;
  showText?: boolean;
}) => {
  const { setTheme, theme, resolvedTheme } = useTheme();

  useEffect(() => {
    // Set initial theme based on system preference if no theme is set
    if (!theme) {
      setTheme("system");
    }
  }, [theme, setTheme]);

  useEffect(() => {
    if (resolvedTheme) {
      document.documentElement.setAttribute("data-theme", resolvedTheme);
    }
  }, [resolvedTheme]);

  const getCurrentThemeIcon = () => {
    if (theme === "system") {
      return <Monitor className="size-5" />;
    }
    return theme === "dark" ? <Moon className="size-5" /> : <Sun className="size-5" />;
  };

  const getCurrentThemeLabel = () => {
    if (theme === "system") {
      return "سیستم";
    }
    return theme === "dark" ? "تیره" : "روشن";
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className={cn("text-foreground bg-transparent", className)}
        >
          {getCurrentThemeIcon()}
          <span className="sr-only">تغییر تم</span>
          {showText && <span className="text-sm mr-2">{getCurrentThemeLabel()}</span>}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem dir="rtl" onClick={() => setTheme("light")}>
          <Sun className="size-4 ms-2" />
          <span>روشن</span>
        </DropdownMenuItem>
        <DropdownMenuItem dir="rtl" onClick={() => setTheme("dark")}>
          <Moon className="size-4 ms-2" />
          <span>تیره</span>
        </DropdownMenuItem>
        <DropdownMenuItem dir="rtl" onClick={() => setTheme("system")}>
          <Monitor className="size-4 ms-2" />
          <span>سیستم</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export { ThemeSwitcher };
