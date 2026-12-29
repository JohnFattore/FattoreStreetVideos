import { AbsoluteFill } from "remotion";
import { captionBand, safe } from "../theme";

/** The content box every scene draws inside: clear of platform UI, the logo and the captions. */
export const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      paddingTop: safe.top + 40,
      paddingBottom: safe.bottom + captionBand,
      paddingLeft: safe.side,
      paddingRight: safe.side,
      justifyContent: "center",
      gap: 48,
    }}
  >
    {children}
  </AbsoluteFill>
);
