"use client"
import { Box, styled, Typography } from "@mui/material";

// -------------------FlexBox Styles-------------------------
export const FlexBox = styled(Box)(()=>({
  display:"flex",
  flexDirection:"row",
  alignItems:"center"
}))
export const FlexCentered = styled(FlexBox)(()=>({
  justifyContent:"center",
  alignItems:"center"
}))
export const FlexBetween = styled(FlexCentered)(()=>({
  justifyContent:"space-between",
}))
export const FlexStart = styled(FlexCentered)(()=>({
  justifyContent:"start",
}))
export const InlineTypography = styled(Typography)(() => ({
  whiteSpace: "nowrap",
}))


export const Typography800 = styled(Typography)(() => ({
  fontWeight: 800,
}))