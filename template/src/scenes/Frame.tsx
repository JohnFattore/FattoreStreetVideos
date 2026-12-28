import { AbsoluteFill } from "remotion";
import { safe } from "../theme";

/** The content box every scene draws inside: clear of platform UI and the logo. */
export const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      paddingTop: safe.top + 40,
      paddingBottom: safe.bottom,
      paddingLeft: safe.side,
      paddingRight: safe.side,
      justifyContent: "center",
      gap: 48,
    }}
  >
    {children}
  </AbsoluteFill>
);
