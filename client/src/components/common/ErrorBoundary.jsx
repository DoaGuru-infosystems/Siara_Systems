import React, { Component } from "react";

/**
 * Global ErrorBoundary
 * Catches uncaught runtime errors in child component trees,
 * ensures the static preloader is removed from DOM,
 * and displays an accessible fallback interface.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an unhandled error:", error, errorInfo);
    // Guarantee preloader removal if an error halts the render cycle
    const preloader = document.getElementById("preloader");
    if (preloader) {
      preloader.remove();
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "32px",
            textAlign: "center",
            fontFamily: "var(--td-ff-body, system-ui, sans-serif)",
            backgroundColor: "var(--td-common-white, #ffffff)",
            color: "var(--td-theme-secondary, #20282D)",
          }}
        >
          <h2 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "12px" }}>
            Something went wrong
          </h2>
          <p
            style={{
              maxWidth: "520px",
              color: "var(--td-grey-2, #819099)",
              marginBottom: "24px",
              lineHeight: 1.6,
            }}
          >
            An unexpected error occurred while loading this view. You can refresh
            the page or return to the home screen.
          </p>
          <a
            href="/"
            style={{
              padding: "12px 28px",
              backgroundColor: "var(--td-theme-primary, #195de2)",
              color: "#ffffff",
              textDecoration: "none",
              borderRadius: "4px",
              fontWeight: 600,
            }}
          >
            Back to Home
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}
