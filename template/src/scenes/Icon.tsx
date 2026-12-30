import type { IconName } from "../types";

const paths: Record<IconName, React.ReactNode> = {
  worker: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <circle cx="12" cy="12" r="7" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" />
    </>
  ),
  function: <path d="M6 4h3l8 16h2M11 9.5 5.5 20" />,
  email: <path d="M3 6h18v12H3zM3 7l9 7 9-7" />,
  shipping: (
    <>
      <path d="M2 6h12v10H2zM14 10h4l4 3v3h-8z" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
  analytics: <path d="M4 20V11M10 20V5M16 20v-7M21 20H2" />,
  container: <path d="M2.5 6h19v12h-19zM7.25 9v6M12 9v6M16.75 9v6" />,
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </>
  ),
  read: (
    <>
      <circle cx="10" cy="10" r="6.5" />
      <path d="M15 15l6 6" />
    </>
  ),
  write: <path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4" />,
  app: <path d="M3 5h18v14H3zM3 9h18M9 13l-2 2 2 2M15 13l2 2-2 2" />,
};

export const Icon: React.FC<{ name: IconName; color: string; size: number }> = ({ name, color, size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    {paths[name]}
  </svg>
);
