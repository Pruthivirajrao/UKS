import { Collapse, Fade } from '@mui/material'
import React from 'react'

export interface FadableCollapseProps {
  children: React.ReactNode,
  show: boolean,
  timeout?: number
}

export const FadableCollapse = ({ children, show, timeout = 100 }: FadableCollapseProps) => {
  return (
    <Fade in={show} timeout={timeout}>
      <Collapse in={show} timeout={timeout ? timeout * 2 : 0}>
        {children}
      </Collapse>
    </Fade>
  )
}
