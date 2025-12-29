import { FlexBetween, FlexBox, Typography800 } from "@/theme/commonStyles";
import {
  Box,
  IconButton,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import navItems from "./nav.json";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Close, Menu } from "@mui/icons-material";
import { useState } from "react";

const MobileHeader = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [navItemId,setNavItemId] = useState<number | null>(null);
  const toggleDrawer = (state: boolean) => () => {
    setOpen(state);
  };

  const navItemClicked = (link:string,navId:number)=>{
    router.push(link)
    setOpen(false)
    setNavItemId(navId)
  }

  return (
    <>
      {/* HEADER */}
      <FlexBetween sx={{ margin: "3.906vw 9.375vw" }}>
        <FlexBox
          sx={{ cursor: "pointer", alignItems: "center" }}
          onClick={() => router.push("/")}
        >
          <Box
            sx={{
              height: "7.031vw",
              width: "7.031vw",
              position: "relative",
            }}
          >
            <Image src="/images/logo.svg" fill alt="logo-uks" />
          </Box>
          <Typography800 fontSize={"5vw"}>UKS</Typography800>
        </FlexBox>

        <Box>
          <Toolbar sx={{ padding: 0 }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={toggleDrawer(true)}
            >
              <Menu />
            </IconButton>
          </Toolbar>
        </Box>
      </FlexBetween>

      {/* SIDE NAVBAR */}
      <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
        <FlexBetween sx={{ margin: "2.688vw" }}>
          <FlexBox
            sx={{ cursor: "pointer", alignItems: "center" }}
            onClick={() => router.push("/")}
          >
            <Box
              sx={{
                height: "7.031vw",
                width: "7.031vw",
                position: "relative",
              }}
            >
              <Image src="/images/logo.svg" fill alt="logo-uks" />
            </Box>
            <Typography800 fontSize={"5vw"}>UKS</Typography800>
          </FlexBox>
          <Close onClick={() => setOpen(false)} />
        </FlexBetween>
        <Box
          sx={{ width: 400 }}
          role="presentation"
          onClick={toggleDrawer(false)}
        >
          <List sx={{ padding: "0 2.68vw" }}>
            {navItems?.length > 0 &&
              navItems?.map((eachItem) => (
                <ListItem
                  key={eachItem?.id}
                    onClick={()=>navItemClicked(eachItem?.link,eachItem?.id)}
                  sx={{ borderBottom: "1px solid gray" }}
                >
                  <ListItemText sx={{color:navItemId===eachItem?.id?"orange":""}} primary={eachItem?.label} />
                </ListItem>
              ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default MobileHeader;
