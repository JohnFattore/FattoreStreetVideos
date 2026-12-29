import { colors, font, safe } from "./theme";

export const Logo: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: safe.top - 90,
      width: "100%",
      textAlign: "center",
      fontFamily: font,
      fontSize: 34,
      fontWeight: 700,
      letterSpacing: 8,
      color: colors.accent,
      opacity: 0.85,
    }}
  >
    FATTORE STREET
  </div>
);
