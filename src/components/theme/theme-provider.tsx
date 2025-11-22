"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";
import { PropsWithChildren, useEffect } from "react";
import { useTheme } from "next-themes";

// Updates browser UI colors (address bar, status bar, navigation buttons) based on theme
const ThemeColorUpdater = () => {
  const { theme } = useTheme();

  useEffect(() => {
    // Set theme color based on current theme
    const color = theme === "dark" ? "#0a0a0a" : "#ffffff";

    // Meta tags for different browser UIs
    const metaTags = [
      { name: "theme-color", content: color }, // Chrome 39+ (Android), Firefox OS, Opera
      { name: "msapplication-navbutton-color", content: color }, // Windows Phone navigation buttons
      { name: "apple-mobile-web-app-status-bar-style", content: color }, // iOS Safari status bar
    ];

    // Dynamically update or create meta tags to change browser UI colors
    metaTags.forEach(({ name, content }) => {
      let meta = document.querySelector(`meta[name='${name}']`);
      if (meta) {
        meta.setAttribute("content", content);
      } else {
        meta = document.createElement("meta");
        meta.setAttribute("name", name);
        meta.setAttribute("content", content);
        document.head.appendChild(meta);
      }
    });
  }, [theme]);

  return null;
};

const ThemeProvider = ({ children }: PropsWithChildren) => (
  <NextThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
    <ThemeColorUpdater />
    {children}
  </NextThemeProvider>
);

export { ThemeProvider };
