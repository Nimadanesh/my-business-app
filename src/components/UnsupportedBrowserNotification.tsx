"use client";
import { useEffect } from "react";

const UnsupportedBrowserNotification = () => {
  useEffect(() => {
    function checkBrowserCompatibility() {
      // Check for modern features (post-2020)
      function hasModernFeatures() {
        const requiredFeatures = [
          () => "fetch" in window,
          () => "Promise" in window,
          () => Array.prototype.includes,
          () => Object.assign,
          () => CSS && CSS.supports && CSS.supports("display", "grid"),
          () => CSS && CSS.supports && CSS.supports("display", "flex"),
        ];

        let supportedFeatures = 0;
        requiredFeatures.forEach((test) => {
          try {
            if (test()) supportedFeatures++;
          } catch (e) {
            // Feature not supported
          }
        });

        // Require at least 80% of modern features
        return supportedFeatures / requiredFeatures.length >= 0.8;
      }

      // Check if browser is Chrome-based
      function isChromeFriendlyBrowser() {
        const userAgent = navigator.userAgent;

        // First, check for Chrome-specific APIs that are more reliable than user agent
        const chromeApis = [
          "chrome" in window, // Chrome global object
          "webkitRequestAnimationFrame" in window,
          navigator.userAgent !== undefined, // Chrome 90+ feature
        ];

        // If we have Chrome APIs, it's likely Chrome even with spoofed UA
        if (chromeApis.some((api) => api)) {
          return true;
        }

        // Check for Blink engine features (Chrome's rendering engine)
        const blinkFeatures = [
          CSS && CSS.supports && CSS.supports("-webkit-appearance", "none"),
          "webkitURL" in window,
          "webkitRequestFileSystem" in window,
        ];

        if (blinkFeatures.some((feature) => feature)) {
          // Additional check: real Safari won't have chrome object
          if (!("chrome" in window) && /Safari/i.test(userAgent) && !/Chrome/i.test(userAgent)) {
            return false; // This is real Safari
          }
          return true;
        }

        // Fallback to user agent detection
        const chromeBasedPatterns = [
          /Chrome/i,
          /Chromium/i,
          /CriOS/i, // Chrome on iOS
          /EdgA/i, // Edge on Android
        ];

        // Exclude definitively non-Chrome browsers
        const definitelyNotChrome = [
          /Firefox/i && !/Chrome/i,
          /FxiOS/i, // Firefox on iOS
          // Don't exclude Safari here as it might be Chrome in device emulation
        ];

        const hasChromeinUA = chromeBasedPatterns.some((pattern) => pattern.test(userAgent));
        const isDefinitelyNotChrome = definitelyNotChrome.some((pattern) =>
          pattern.test(userAgent),
        );

        if (isDefinitelyNotChrome) {
          return false;
        }

        // If UA says Safari but we're in Chrome DevTools emulation, Chrome APIs should exist
        if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent)) {
          // This might be Chrome emulating Safari
          return "chrome" in window || navigator.webdriver !== undefined;
        }

        return hasChromeinUA;
      }

      // Get browser name for display
      function getBrowserName() {
        const userAgent = navigator.userAgent;

        // Check for Chrome-specific indicators first
        if ("chrome" in window) {
          if (/Edg/i.test(userAgent)) return "Edge (Chromium)";
          if (/OPR|Opera/i.test(userAgent)) return "Opera";
          if (/Brave/i.test(userAgent)) return "Brave";
          return "Chrome (or Chrome-based)";
        }

        if (/Firefox/i.test(userAgent)) return "Firefox";
        if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent) && !("chrome" in window))
          return "Safari";
        if (/Edge/i.test(userAgent)) return "Edge";

        return "Unknown Browser";
      }

      const hasModern = hasModernFeatures();
      const isChromeFriendly = isChromeFriendlyBrowser();
      const browserName = getBrowserName();

      console.log("Browser compatibility check:", {
        browserName,
        hasModernFeatures: hasModern,
        isChromeFriendly: isChromeFriendly,
      });

      // Show alert if not Chrome-based OR lacks modern features
      if (!isChromeFriendly || !hasModern) {
        let message = "";

        if (!isChromeFriendly && !hasModern) {
          message = `شما از ${browserName} استفاده می‌کنید که مبتنی بر کروم نیست و فاقد ویژگی‌های مدرن وب است. برای بهترین تجربه، لطفاً به Chrome یا مرورگر دیگری مبتنی بر کروم تغییر دهید.`;
        } else if (!isChromeFriendly) {
          message = `شما از ${browserName} استفاده می‌کنید. برای سازگاری بهینه، استفاده از Chrome یا سایر مرورگرهای مبتنی بر کروم را توصیه می‌کنیم.`;
        } else if (!hasModern) {
          message = `نسخه ${browserName} شما قدیمی به نظر می‌رسد و فاقد ویژگی‌های مدرن وب است. لطفاً به آخرین نسخه به‌روزرسانی کنید.`;
        }

        alert(message);

        return false; // Browser not compatible
      }

      return true; // Browser is compatible
    }

    checkBrowserCompatibility();
  }, []);

  return null;
};

export default UnsupportedBrowserNotification;
