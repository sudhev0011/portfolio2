import { DatabaseZap, Server, ShieldCheck } from "lucide-react";
import type { StackIconName } from "../data/portfolio";

interface Props {
  name: StackIconName;
  size?: number;
}

export function StackIcon({ name, size = 22 }: Props) {
  switch (name) {
    case "react":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#18181B" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#18181B" strokeWidth="1.6" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            transform="rotate(60 12 12)"
            stroke="#18181B"
            strokeWidth="1.6"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            transform="rotate(120 12 12)"
            stroke="#18181B"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#18181B" />
          <path
            d="M6.5 11H12.5M9.5 11V18M18.2 12.2C17.6 11.4 16.6 11 15.6 11C14.2 11 13.3 11.8 13.3 12.9C13.3 14.1 14.2 14.6 15.7 15C17 15.4 17.8 15.9 17.8 17C17.8 18.1 16.8 18.9 15.3 18.9C14.1 18.9 13.1 18.4 12.5 17.6"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#18181B" />
          <path
            d="M11 11V16.8C11 18.1 10.2 18.8 9 18.8C8.1 18.8 7.5 18.4 7.1 17.8M18 12.2C17.4 11.4 16.5 11 15.5 11C14.2 11 13.3 11.8 13.3 12.9C13.3 14.1 14.2 14.6 15.6 15C16.9 15.4 17.7 15.9 17.7 17C17.7 18.1 16.7 18.9 15.2 18.9C14 18.9 13 18.4 12.4 17.6"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "tanstack":
      return <DatabaseZap size={size} strokeWidth={1.8} color="#18181B" aria-hidden="true" />;
    case "nodejs":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5L20.2 7.25V16.75L12 21.5L3.8 16.75V7.25L12 2.5Z"
            stroke="#18181B"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fontSize="7"
            fontWeight="700"
            fill="#18181B"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );
    case "shield":
      return <ShieldCheck size={size} strokeWidth={1.8} color="#18181B" aria-hidden="true" />;
    case "socketio":
      return <Server size={size} strokeWidth={1.8} color="#18181B" aria-hidden="true" />;
    case "firebase":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5.5 17.5L8.2 4.5L12 10.5L15.8 6.5L18.5 17.5L12 21L5.5 17.5Z"
            stroke="#18181B"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "mongodb":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5C12 2.5 17 7.5 17 13C17 16.5 14.5 19.2 12 20.5C9.5 19.2 7 16.5 7 13C7 7.5 12 2.5 12 2.5Z"
            fill="#18181B"
          />
          <path d="M12 9V21.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "docker":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 13.5H18.5C19.6 13.5 20.5 12.6 21 11.5C20 11 19 11.2 18.5 11.7C18.5 10.6 17.9 9.7 17 9.2C16.5 10.2 16.7 11.3 17.3 12H3V13.5Z"
            fill="#18181B"
          />
          <path
            d="M3.2 13.5C3.5 17.2 6.5 19.5 11 19.5C15.8 19.5 19.3 16.8 20.2 13.5H3.2Z"
            fill="#18181B"
          />
          <rect x="6" y="9" width="2.6" height="2.4" fill="#18181B" />
          <rect x="9.4" y="9" width="2.6" height="2.4" fill="#18181B" />
          <rect x="12.8" y="9" width="2.6" height="2.4" fill="#18181B" />
          <rect x="9.4" y="5.8" width="2.6" height="2.4" fill="#18181B" />
        </svg>
      );
    case "github":
      return <GitHubIcon size={size} />;
    case "stripe":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#18181B" />
          <path
            d="M15.2 9.2C14.3 8.5 13.1 8.2 11.9 8.2C10.1 8.2 8.9 9.1 8.9 10.4C8.9 12.8 14.8 12.1 14.8 14.9C14.8 16.2 13.6 17.1 11.6 17.1C10.2 17.1 9 16.7 8.1 16"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.94c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}
