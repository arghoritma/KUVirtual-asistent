"use client";

import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

export function PWAInstaller() {
  const { toast } = useToast();

  useEffect(() => {
    // Check if we're in a browser environment first
    if (typeof window === "undefined" || typeof navigator === "undefined") {
      return;
    }

    // Register service worker with better error handling
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js", {
          scope: "/",
        })
        .then((registration) => {
          console.log("SW registered: ", registration);

          // Check for updates
          registration.addEventListener("updatefound", () => {
            const newWorker = registration.installing;
            if (newWorker) {
              newWorker.addEventListener("statechange", () => {
                if (
                  newWorker.state === "installed" &&
                  navigator.serviceWorker.controller
                ) {
                  toast({
                    title: "Pembaruan Tersedia",
                    description:
                      "Versi baru Asisten KU tersedia. Refresh untuk memperbarui.",
                    duration: 5000,
                  });
                }
              });
            }
          });
        })
        .catch((error) => {
          console.log("SW registration failed: ", error);
        });

      // Listen for controllerchange
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        window.location.reload();
      });
    }

    // PWA Install prompt
    let deferredPrompt: any;

    const handleBeforeInstallPrompt = (e: Event) => {
      try {
        // Prevent Chrome 67 and earlier from automatically showing the prompt
        e.preventDefault();
        // Stash the event so it can be triggered later
        deferredPrompt = e;

        // Show install banner after a delay
        setTimeout(() => {
          toast({
            title: "📱 Pasang Asisten KU",
            description:
              "Tambahkan Asisten KU ke layar utama untuk pengalaman yang lebih baik!",
            duration: 8000,
            action: (
              <button
                onClick={handleInstallClick}
                className="ml-auto rounded bg-primary px-3 py-1 text-xs text-primary-foreground hover:bg-primary/90"
              >
                Pasang
              </button>
            ),
          });
        }, 3000);
      } catch (error) {
        console.error("Error handling install prompt:", error);
      }
    };

    const handleInstallClick = async () => {
      try {
        if (deferredPrompt) {
          // Show the prompt
          deferredPrompt.prompt();

          // Wait for the user to respond to the prompt
          const { outcome } = await deferredPrompt.userChoice;

          if (outcome === "accepted") {
            toast({
              title: "✅ Pemasangan Dimulai",
              description: "Asisten KU sedang ditambahkan ke layar utama!",
            });
          }

          // Clear the saved prompt since it can only be used once
          deferredPrompt = null;
        }
      } catch (error) {
        console.error("Error installing PWA:", error);
      }
    };

    const handleAppInstalled = () => {
      toast({
        title: "🎉 Berhasil Dipasang!",
        description: "Asisten KU telah ditambahkan ke layar utama.",
      });
      deferredPrompt = null;
    };

    try {
      // Listen for the beforeinstallprompt event
      window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.addEventListener("appinstalled", handleAppInstalled);

      // iOS Safari install detection
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
      const isStandalone = window.matchMedia(
        "(display-mode: standalone)"
      ).matches;

      if (isIOS && !isStandalone) {
        setTimeout(() => {
          toast({
            title: "🍎 Pasang di iOS",
            description:
              'Ketuk tombol share dan pilih "Tambah ke Layar Utama" untuk memasang Asisten KU!',
            duration: 10000,
          });
        }, 5000);
      }
    } catch (error) {
      console.error("Error setting up PWA events:", error);
    }

    // Cleanup
    return () => {
      try {
        window.removeEventListener(
          "beforeinstallprompt",
          handleBeforeInstallPrompt
        );
        window.removeEventListener("appinstalled", handleAppInstalled);
      } catch (error) {
        console.error("Error cleaning up PWA events:", error);
      }
    };
  }, [toast]);

  // This component doesn't render anything
  return null;
}

// PWA Status component to show connection status
export function PWAStatus() {
  const { toast } = useToast();

  useEffect(() => {
    // Check if we're in a browser environment first
    if (typeof window === "undefined") {
      return;
    }

    const handleOnline = () => {
      try {
        toast({
          title: "🌐 Kembali Online",
          description: "Koneksi internet pulih. Semua fitur tersedia.",
          duration: 3000,
        });
      } catch (error) {
        console.error("Error handling online event:", error);
      }
    };

    const handleOffline = () => {
      try {
        toast({
          title: "📴 Mode Offline",
          description: "Anda sedang offline. Beberapa fitur mungkin terbatas.",
          variant: "destructive",
          duration: 5000,
        });
      } catch (error) {
        console.error("Error handling offline event:", error);
      }
    };

    try {
      window.addEventListener("online", handleOnline);
      window.addEventListener("offline", handleOffline);
    } catch (error) {
      console.error("Error adding network event listeners:", error);
    }

    return () => {
      try {
        window.removeEventListener("online", handleOnline);
        window.removeEventListener("offline", handleOffline);
      } catch (error) {
        console.error("Error removing network event listeners:", error);
      }
    };
  }, [toast]);

  return null;
}
