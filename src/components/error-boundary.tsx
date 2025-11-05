"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<
  React.PropsWithChildren<{}>,
  ErrorBoundaryState
> {
  constructor(props: React.PropsWithChildren<{}>) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 to-orange-50 dark:from-purple-950 dark:to-orange-950">
          <Card className="w-full max-w-md mx-auto shadow-lg">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <CardTitle className="text-xl text-red-800 dark:text-red-200">
                Oops! Terjadi Kesalahan
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-gray-600 dark:text-gray-400">
                Maaf, aplikasi mengalami masalah. Tim kami akan segera
                memperbaikinya.
              </p>

              <div className="space-y-2">
                <Button
                  onClick={() => window.location.reload()}
                  className="w-full"
                  variant="default"
                >
                  🔄 Muat Ulang Halaman
                </Button>

                <Button
                  onClick={() => this.setState({ hasError: false })}
                  variant="outline"
                  className="w-full"
                >
                  🔁 Coba Lagi
                </Button>
              </div>

              {process.env.NODE_ENV === "development" && this.state.error && (
                <details className="text-left mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded text-sm">
                  <summary className="cursor-pointer font-medium mb-2">
                    Detail Error (Development)
                  </summary>
                  <pre className="whitespace-pre-wrap text-xs overflow-auto">
                    {this.state.error.stack}
                  </pre>
                </details>
              )}
            </CardContent>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}
