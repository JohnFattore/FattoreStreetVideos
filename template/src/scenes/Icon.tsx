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
  file: <path d="M5 2.5h9l5 5v14H5zM14 2.5v5h5M8.5 12.5h7M8.5 16.5h7" />,
  bucket: (
    <>
      <ellipse cx="12" cy="5.5" rx="8.5" ry="3" />
      <path d="M3.5 5.5 6 19.5c.3 1.2 2.9 2 6 2s5.7-.8 6-2l2.5-14" />
    </>
  ),
  building: <path d="M5 21.5v-19h14v19M2.5 21.5h19M9 7h1.5M13.5 7H15M9 11.5h1.5M13.5 11.5H15M10 21.5V16h4v5.5" />,
  routes: <path d="M2.5 12H9M9 12c4 0 4-6 8-6h4M9 12c4 0 4 6 8 6h4M18 3l3 3-3 3M18 15l3 3-3 3" />,
  gateway: <path d="M2 21.5h20M4.5 21.5V11a7.5 7.5 0 0 1 15 0v10.5M8.5 21.5V11a3.5 3.5 0 0 1 7 0v10.5" />,
  plug: <path d="M8.5 2.5V8M15.5 2.5V8M5.5 8h13v3.5a6.5 6.5 0 0 1-13 0zM12 18v4" />,
  receipt: <path d="M5 2.5h14v19l-2.33-2-2.34 2-2.33-2-2.33 2-2.34-2-2.66 2zM8.5 7.5h7M8.5 11.5h7M8.5 15.5h4" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
      <path d="M2.5 12h19M4.2 7h15.6M4.2 17h15.6" />
    </>
  ),
  lock: <path d="M4.5 10.5h15v11h-15zM7.5 10.5V7a4.5 4.5 0 0 1 9 0v3.5M12 14.5v3" />,
  rack: <path d="M4 2.5h16v19H4zM4 8.8h16M4 15.2h16M7.5 5.7H8M7.5 12H8M7.5 18.3H8M12 5.7h4.5M12 12h4.5M12 18.3h4.5" />,
  request: <path d="M2.5 3.5h19v13H12l-5 4.5v-4.5H2.5zM9.5 8a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.8-1.1 1.4M12 13.7v.1" />,
  bank: <path d="M2.5 9.5 12 3l9.5 6.5zM5.5 9.5V18M10 9.5V18M14 9.5V18M18.5 9.5V18M4 18h16M2.5 21.5h19" />,
  computer: <path d="M2.5 4h19v12.5h-19zM12 16.5v4M7.5 20.5h9" />,
  photo: (
    <>
      <path d="M2.5 4.5h19v15h-19zM2.5 17l6-6 5 5 3-3 5 4.5" />
      <circle cx="16" cy="8.7" r="1.6" />
    </>
  ),
  disk: (
    <>
      <path d="M4 2.5h16v19H4zM12 10l-4.5 7.5M14.5 18.5H17" />
      <circle cx="12" cy="10" r="5" />
      <circle cx="12" cy="10" r="1.2" />
    </>
  ),
  folder: <path d="M2.5 19.5v-15h7l2.5 3h9.5v12zM2.5 11h19" />,
  link: <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.3-3.3a4.5 4.5 0 0 0-6.4-6.4L12 5.6M14 10a4.5 4.5 0 0 0-6.4 0l-3.3 3.3a4.5 4.5 0 0 0 6.4 6.4l1.3-1.3" />,
};

export const Icon: React.FC<{ name: IconName; color: string; size: number }> = ({ name, color, size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    {paths[name]}
  </svg>
);
