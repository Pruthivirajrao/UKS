import "@mui/material/Typography";

declare module "@mui/material/Typography" {
  interface TypographyVariants {
    "t-14": React.CSSProperties;
    "t-10": React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    "t-14"?: React.CSSProperties;
    "t-10"?: React.CSSProperties;
  }
}
