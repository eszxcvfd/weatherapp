import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Weather",
  description: "Weather dashboard — quick weather lookup for cities worldwide",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='22' cy='12' r='5' fill='%23fbbf24'/><circle cx='16' cy='20' r='4' fill='%23fbbf24'/><circle cx='10' cy='14' r='3' fill='%23fbbf24'/></svg>",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <style>{`
          body {
            margin: 0;
            padding: 0;
            background-color: oklch(0.95 0.005 250);
            font-family: Inter, system-ui, sans-serif;
          }
            @media (min-width: 768px) {
              .hero-row {
                grid-template-columns: 1fr 1fr !important;
              }
            }
            .metrics-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 12px;
            }
            .metric-card {
              background-color: oklch(0.96 0.005 250);
              border: 1px solid oklch(0.9 0.01 250);
              border-radius: 8px;
              padding: 12px;
              display: flex;
              flex-direction: column;
              gap: 4px;
            }
            .metric-label {
              font-size: 0.75rem;
              font-weight: 500;
              text-transform: uppercase;
              color: oklch(0.45 0.01 250);
              letter-spacing: 0.05em;
            }
            .metric-value {
              font-size: 1.125rem;
              font-weight: 600;
              color: oklch(0.2 0.01 250);
            }
            .forecast-list {
              display: flex;
              flex-direction: column;
              gap: 0;
            }
            .forecast-row {
              display: flex;
              flex-direction: column;
              padding: 12px 0;
              border-bottom: 1px solid oklch(0.9 0.01 250);
            }
            .forecast-row:last-child {
              border-bottom: none;
            }
            .forecast-day {
              flex: 1;
              font-weight: 500;
              color: oklch(0.2 0.01 250);
            }
            .forecast-condition {
              flex: 1.5;
              display: flex;
              align-items: center;
              gap: 8px;
              color: oklch(0.45 0.01 250);
              font-size: 0.875rem;
            }
            .forecast-temp {
              flex: 1;
              text-align: right;
              font-variant-numeric: tabular-nums;
            }
            .forecast-temp-max {
              font-weight: 600;
              color: oklch(0.2 0.01 250);
            }
            .forecast-temp-min {
              color: oklch(0.45 0.01 250);
            }
            .forecast-secondary {
              display: flex;
              gap: 12px;
              margin-top: 4px;
              font-size: 0.75rem;
              color: oklch(0.5 0.01 250);
            }
            .hourly-container {
              overflow-x: auto;
              display: flex;
              gap: 12px;
              padding-bottom: 8px;
              scrollbar-width: none;
            }
            .hourly-container::-webkit-scrollbar {
              display: none;
            }
            .hourly-card {
              min-width: 120px;
              flex-shrink: 0;
              background-color: oklch(0.96 0.005 250);
              border: 1px solid oklch(0.9 0.01 250);
              border-radius: 8px;
              padding: 12px;
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 8px;
              text-align: center;
            }
            .hourly-time {
              font-size: 0.875rem;
              font-weight: 600;
              color: oklch(0.45 0.01 250);
            }
            .hourly-temp {
              font-size: 1.25rem;
              font-weight: 700;
              color: oklch(0.2 0.01 250);
            }
            .hourly-metrics {
              display: flex;
              flex-direction: column;
              gap: 2px;
              font-size: 0.75rem;
              color: oklch(0.5 0.01 250);
              margin-top: 4px;
            }
            .aqi-card {
              background-color: #fff;
              border: 1px solid oklch(0.9 0.01 250);
              border-radius: 12px;
              padding: 16px;
              display: flex;
              flex-direction: column;
              gap: 16px;
            }
            .aqi-header {
              display: flex;
              justify-content: space-between;
              align-items: center;
            }
            .aqi-title {
              font-size: 1rem;
              font-weight: 600;
              color: oklch(0.2 0.01 250);
            }
            .aqi-pill {
              font-size: 0.75rem;
              font-weight: 600;
              padding: 4px 10px;
              border-radius: 999px;
              background-color: oklch(0.6 0.15 250 / 0.1);
              color: oklch(0.6 0.15 250);
              text-transform: uppercase;
              letter-spacing: 0.02em;
            }
            .aqi-value-display {
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 4px;
            }
            .aqi-value {
              font-size: 2.5rem;
              font-weight: 700;
              color: oklch(0.2 0.01 250);
              line-height: 1;
            }
            .aqi-grid {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 8px;
              padding-top: 8px;
              border-top: 1px solid oklch(0.95 0.01 250);
            }
            .aqi-item {
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 2px;
              text-align: center;
            }
            .aqi-label {
              font-size: 0.625rem;
              font-weight: 600;
              text-transform: uppercase;
              color: oklch(0.5 0.01 250);
            }
            .aqi-stat {
              font-size: 0.875rem;
              font-weight: 600;
              color: oklch(0.2 0.01 250);
            }
            .top-nav {
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding: 12px 24px;
              background-color: oklch(0.98 0.005 250);
              border-bottom: 1px solid oklch(0.9 0.01 250);
              position: sticky;
              top: 0;
              z-index: 50;
            }
            .brand-logo {
              font-size: 1.25rem;
              font-weight: 700;
              color: oklch(0.2 0.01 250);
              letter-spacing: -0.02em;
            }
            .nav-actions {
              display: flex;
              align-items: center;
              gap: 16px;
            }
            .search-container {
              position: relative;
              max-width: 600px;
              margin: 16px auto;
              padding: 0 24px;
            }
            .search-input-wrapper {
              position: relative;
              display: flex;
              align-items: center;
            }
            .search-input {
              width: 100%;
              padding: 10px 12px 10px 36px;
              background-color: #fff;
              border: 1px solid oklch(0.9 0.01 250);
              border-radius: 6px;
              font-family: inherit;
              font-size: 1rem;
              color: oklch(0.2 0.01 250);
              transition: border-color 0.2s, box-shadow 0.2s;
            }
            .search-input:focus {
              outline: none;
              border-color: oklch(0.6 0.15 250);
              box-shadow: 0 0 0 2px oklch(0.6 0.15 250 / 0.1);
            }
            .search-icon-left {
              position: absolute;
              left: 12px;
              color: oklch(0.5 0.01 250);
              pointer-events: none;
            }
            .search-spinner {
              position: absolute;
              right: 12px;
              width: 16px;
              height: 16px;
              border: 2px solid oklch(0.9 0.01 250);
              border-top-color: oklch(0.6 0.15 250);
              border-radius: 50%;
              animation: spin 0.8s linear infinite;
            }
            .search-dropdown {
              position: absolute;
              top: 100%;
              left: 24px;
              right: 24px;
              margin-top: 4px;
              background-color: #fff;
              border: 1px solid oklch(0.9 0.01 250);
              border-radius: 8px;
              box-shadow: 0 4px 12px oklch(0 0 0 / 0.05);
              z-index: 40;
              max-height: 300px;
              overflow-y: auto;
            }
            .search-result-item {
              width: 100%;
              text-align: left;
              padding: 12px 16px;
              background: none;
              border: none;
              font-family: inherit;
              font-size: 0.9375rem;
              color: oklch(0.2 0.01 250);
              cursor: pointer;
              transition: background-color 0.1s;
              border-bottom: 1px solid oklch(0.96 0.005 250);
            }
            .search-result-item:last-child {
              border-bottom: none;
            }
            .search-result-item:hover, .search-result-item:focus {
              background-color: oklch(0.96 0.005 250);
              outline: none;
            }
            .lang-pill {
              display: flex;
              background-color: oklch(0.94 0.005 250);
              padding: 3px;
              border-radius: 999px;
              gap: 2px;
            }
            .lang-btn {
              padding: 4px 12px;
              border-radius: 999px;
              border: none;
              background: none;
              font-size: 0.75rem;
              font-weight: 600;
              color: oklch(0.45 0.01 250);
              cursor: pointer;
              transition: all 0.2s;
            }
            .lang-btn.active {
              background-color: oklch(0.6 0.15 250);
              color: #fff;
            }
            .skeleton {
              background-color: oklch(0.9 0.01 250);
              opacity: 0.5;
              animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            }
            @keyframes pulse {
              0%, 100% { opacity: 1; }
              50% { opacity: .5; }
            }
          `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
