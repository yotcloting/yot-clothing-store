"use client";

import { useEffect } from "react";

export default function PwaRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    let registration: ServiceWorkerRegistration | undefined;
    let hadController = Boolean(navigator.serviceWorker.controller);
    let reloading = false;

    const checkForUpdates = async () => {
      try {
        if (!registration) return;
        await registration.update();
      } catch (error) {
        console.warn("YOT MANAGER: no se pudo comprobar la actualización", error);
      }
    };

    const onControllerChange = () => {
      // Do not reload on first installation; reload only when an existing
      // installed app receives its replacement worker.
      if (!hadController || reloading) return;
      reloading = true;
      window.location.reload();
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible") void checkForUpdates();
    };

    const onOnline = () => void checkForUpdates();
    const onPageShow = () => void checkForUpdates();

    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);

    void navigator.serviceWorker.register("/sw.js", {
      scope: "/",
      updateViaCache: "none",
    }).then(async (value) => {
      registration = value;
      // Check immediately and whenever the user returns to the manager.
      await registration.update();
      hadController = Boolean(navigator.serviceWorker.controller);
    }).catch((error) => {
      console.error("YOT PWA:", error);
    });

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", onVisibility);
    window.addEventListener("online", onOnline);
    window.addEventListener("pageshow", onPageShow);
    // Check periodically while the installed manager is open. Browsers may
    // throttle background tabs, so also check on focus, visibility and resume.
    const interval = window.setInterval(() => void checkForUpdates(), 5 * 60 * 1000);

    return () => {
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", onVisibility);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("pageshow", onPageShow);
      window.clearInterval(interval);
    };
  }, []);

  return null;
}
