import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Avatar from "@mui/material/Avatar";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import { Typography } from "@mui/material";
import { useSession } from "next-auth/react";

const lightColor = "rgba(255, 255, 255, 0.7)";

interface HeaderProps {
  onDrawerToggle: () => void;
  navToggle: () => void;
}

export default function Header(props: HeaderProps) {
  const session = useSession();
  const { onDrawerToggle, navToggle } = props;

  return (
    <React.Fragment>
      <AppBar color="primary" position="sticky" elevation={0}>
        <Toolbar>
          <Grid container spacing={1} alignItems="center">
            <Grid sx={{ display: { sm: "block", xs: "block", md: "none" } }} item>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                onClick={onDrawerToggle}
                edge="start"
              >
                <MenuIcon />
              </IconButton>
            </Grid>
            {/* <Grid sx={{ display: { sm: "block", xs: "none" } }} item>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                onClick={navToggle}
                edge="start"
              >
                <MenuIcon />
              </IconButton>
            </Grid> */}
            <label
              style={{ fontSize: "20px", height: "1.5rem", fontWeight: "bold" }}
            >
              ระบบรายงานประสิทธิภาพกล้องวงจรปิด - CCTV
            </label>
            <Grid item xs />
            <Grid item>
              <Typography
              >
                {session.data?.user?.firstname} {session.data?.user?.lastname}
              </Typography>
            </Grid>
            <Grid item>
              <IconButton color="inherit" sx={{ p: 0.5 }}>
                <Avatar />
              </IconButton>
            </Grid>
          </Grid>
        </Toolbar>
      </AppBar>
    </React.Fragment>
  );
}
