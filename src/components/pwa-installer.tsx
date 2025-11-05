"use client";

import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

export function PWAInstaller() {
  const { toast } = useToast();

  useEffect(() => {
    // Register service worker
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
    };

    const handleInstallClick = async () => {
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
    };

    const handleAppInstalled = () => {
      toast({
        title: "🎉 Berhasil Dipasang!",
        description: "Asisten KU telah ditambahkan ke layar utama.",
      });
      deferredPrompt = null;
    };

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

    // Cleanup
    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, [toast]);

  // This component doesn't render anything
  return null;
}

// PWA Status component to show connection status
export function PWAStatus() {
  const { toast } = useToast();

  useEffect(() => {
    const handleOnline = () => {
      toast({
        title: "🌐 Kembali Online",
        description: "Koneksi internet pulih. Semua fitur tersedia.",
        duration: 3000,
      });
    };

    const handleOffline = () => {
      toast({
        title: "📴 Mode Offline",
        description: "Anda sedang offline. Beberapa fitur mungkin terbatas.",
        variant: "destructive",
        duration: 5000,
      });
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [toast]);

  return null;
}
