"use client";

import { FlexBetween, FlexBox, Typography800 } from "@/theme/commonStyles";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import navItems from "./nav.json";
import Link from "next/link";
import { CurvedUnderlineLink, LinkTypography, RelativeBox } from "./Header.styles";
import { useState } from "react";
import { useRouter } from "next/navigation";
import MobileHeader from "./MobileHeader";
import { useMobileCheck } from "@/utils/mobile-check";
import HeaderDropDown from "./HeaderDropDown";

interface SubMenuItem {
  id?: number;
  label: string;
  link: string;
}

interface NavItem {
  label: string;
  link: string;
  id: number;
  submenu?: SubMenuItem[];
}

const Header = () => {
  const router = useRouter();
  const isMobile = useMobileCheck();

  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<NavItem | null>(null);

  const handleMouseEnter = (
    event: React.MouseEvent<HTMLElement>,
    item: NavItem
  ) => {
    setAnchorEl(event.currentTarget);
    setActiveSubmenu(item);
  };

  const handleMouseLeave = () => {
    setAnchorEl(null);
    setActiveSubmenu(null);
  };

  return (
    <Box>
      {isMobile ? (
        <MobileHeader />
      ) : (
        <FlexBetween sx={{ margin: "1.302vw 16.146vw" }}>
          {/* Logo */}
          <FlexBox
            sx={{ cursor: "pointer", alignItems: "center" }}
            onClick={() => router.push("/")}
          >
            <Box
              sx={{
                height: "2.306vw",
                width: "2.306vw",
                position: "relative",
              }}
            >
              <Image src={"/images/logo.svg"} fill alt="logo-uks" />
            </Box>
            <Typography800>UKS</Typography800>
          </FlexBox>

          {/* Navigation */}
          <FlexBox sx={{ gap: "1.979vw" }}>
            {navItems.map((item: NavItem) =>
              item.submenu ? (
                <RelativeBox
                  key={item.id}
                  onMouseEnter={(e) => handleMouseEnter(e, item)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Typography sx={{cursor:"pointer", "&:hover":{color:"orange"}}} >{item.label}</Typography>
                  <HeaderDropDown
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl && activeSubmenu?.id === item.id)}
                    subLinks={item.submenu}
                    onClose={handleMouseLeave}
                  />
                </RelativeBox>
              ) : (
                <RelativeBox
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <LinkTypography $isHover={hoveredId === item.id} href={item.link}>{item.label}</LinkTypography>
                  <CurvedUnderlineLink
                    $isHover={hoveredId === item.id}
                  />
                </RelativeBox>
              )
            )}
          </FlexBox>
        </FlexBetween>
      )}
    </Box>
  );
};

export default Header;
