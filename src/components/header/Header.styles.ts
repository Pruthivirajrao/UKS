'use client';

import { transientProps } from '@/utils/transientProps';
import { styled, Box } from '@mui/material';
import Link from 'next/link';

// Chevron (solid orange triangle)
export const CurvedUnderlineLink = styled(Box,transientProps)<{$isHover:boolean}>(({$isHover})=>({
  width: 0,
  height: 0,
  borderLeft: "0.521vw solid transparent",
  borderRight: "0.521vw solid transparent",
  borderBottom: "0.26vw solid orange",
  display:$isHover?"block":"none",
  position:"absolute",
  bottom:0,
  left:"35%"
}));

export const RelativeBox = styled(Box)(()=>({
    position:"relative"
}))
export const LinkTypography = styled(Link,transientProps)<{$isHover:boolean}>(({$isHover})=>({
  color: $isHover?"orange":"inherit"
}))