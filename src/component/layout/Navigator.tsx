import * as React from "react";
import Divider from "@mui/material/Divider";
import Drawer, { DrawerProps } from "@mui/material/Drawer";
import List from "@mui/material/List";
import Box from "@mui/material/Box";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import { usePathname } from "next/navigation";
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';
import PersonIcon from '@mui/icons-material/Person';
import RoomIcon from '@mui/icons-material/Room';
import Link from "next/link";
import { signOut } from "next-auth/react";
import HomeIcon from '@mui/icons-material/Home';
import NotificationImportantIcon from '@mui/icons-material/NotificationImportant';
import DisplaySettingsIcon from '@mui/icons-material/DisplaySettings';
import RadarIcon from '@mui/icons-material/Radar';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

const item = {
  py: "2px",
  px: 3,
  color: "rgba(0, 0, 0, 0.6)",
  // "&:hover, &:focus": {
  //   bgcolor: "rgba(255, 255, 255, 0.08)",
  // }
};

const itemCategory = {
  boxShadow: "0 -1px 0 rgb(255,255,255,0.1) inset",
  py: 1.5,
  px: 3,
};

export default function Navigator(props: DrawerProps) {
  const { ...other } = props;
  const currentpath = usePathname();
  const dev_arr = currentpath.split("/");

  return (
      <Drawer variant="permanent" {...other}>
        <List disablePadding>
          <ListItem
            sx={{ ...item, ...itemCategory, fontSize: 22, color: "#212121" }}
          >
            <ListItemButton sx={{ fontWeight: "bold", fontSize: "22px", textShadow: "4px 4px 4px rgba(0, 0, 0, 0.2)", }} href="/">Smart E-Panel</ListItemButton>
          </ListItem>
          <Divider />
          <Box>
            <Link href="/" style={{ color: "rgba(255, 255, 255, 0.7)" }}>
              <ListItem disablePadding>
                <ListItemButton
                  selected={dev_arr[1] == "" ? true : false}
                  sx={item}
                >
                  <ListItemIcon>
                    <HomeIcon sx={{ width: 20, height: 20 }} />
                  </ListItemIcon>
                  <ListItemText>หน้าหลัก</ListItemText>
                </ListItemButton>
              </ListItem>
            </Link>
            <Link href="/issues">
              <ListItem disablePadding>
                <ListItemButton
                  selected={dev_arr[1] == "issues" ? true : false}
                  sx={item}
                >
                  <ListItemIcon>
                    <NotificationImportantIcon sx={{ width: 20, height: 20 }} />
                  </ListItemIcon>
                  <ListItemText>ปัญหา</ListItemText>
                </ListItemButton>
              </ListItem>
            </Link>
            <Link href="/location-show">
              <ListItem disablePadding>
                <ListItemButton
                  selected={dev_arr[1] == "location-show" ? true : false}
                  sx={item}
                >
                  <ListItemIcon>
                    <RoomIcon sx={{ width: 20, height: 20 }} />
                  </ListItemIcon>
                  <ListItemText>สถานที่</ListItemText>
                </ListItemButton>
              </ListItem>
            </Link>
            <Link href="/device">
              <ListItem disablePadding>
                <ListItemButton
                  selected={dev_arr[1] == "device" ? true : false}
                  sx={item}
                >
                  <ListItemIcon>
                    <ManageHistoryIcon />
                  </ListItemIcon>
                  <ListItemText>จัดการอุปกรณ์</ListItemText>
                </ListItemButton>
              </ListItem>
            </Link>
            <Link href="/history">
              <ListItem disablePadding>
                <ListItemButton
                  selected={dev_arr[1] == "history" ? true : false}
                  sx={item}
                >
                  <ListItemIcon>
                    <DisplaySettingsIcon />
                  </ListItemIcon>
                  <ListItemText>ข้อมูลอุปกรณ์</ListItemText>
                </ListItemButton>
              </ListItem>
            </Link>
            <Link href="/location">
              <ListItem disablePadding>
                <ListItemButton
                  selected={dev_arr[1] == "location" ? true : false}
                  sx={item}
                >
                  <ListItemIcon>
                    <RadarIcon />
                  </ListItemIcon>
                  <ListItemText>จัดการตำแหน่ง</ListItemText>
                </ListItemButton>
              </ListItem>
            </Link>
            <Link href="/site">
              <ListItem disablePadding>
                <ListItemButton
                  selected={dev_arr[1] == "site" ? true : false}
                  sx={item}
                >
                  <ListItemIcon>
                    <SettingsSuggestIcon />
                  </ListItemIcon>
                  <ListItemText>จัดการไซต์งาน</ListItemText>
                </ListItemButton>
              </ListItem>
            </Link>
            <Divider sx={{ mt: 1 }} />
            <ListItem>
              <ListItemText>Manage</ListItemText>
            </ListItem>
            <Divider sx={{ mb: 1 }} />
            <Link href="/user">
              <ListItem disablePadding>
                <ListItemButton
                  selected={dev_arr[1] == "user" ? true : false}
                  sx={item}
                >
                  <ListItemIcon>
                    <PersonIcon />
                  </ListItemIcon>
                  <ListItemText>จัดการผู้ใช้งาน</ListItemText>
                </ListItemButton>
              </ListItem>
            </Link>
            <Divider sx={{ mt: 1 }} />
          </Box>
          <Box
            sx={{
              position: "fixed",
              bottom: 10,
              left: 0,
              width: 256,
              // bgcolor: "#101F33",
            }}
          >
            <Divider sx={{ mb: 2 }} />
            <Link href="/help">
              <ListItem disablePadding>
                <ListItemButton selected={dev_arr[1] == "help" ? true : false} sx={item}>
                  <ListItemIcon>
                    <HelpOutlineIcon />
                  </ListItemIcon>
                  <ListItemText>HELP</ListItemText>
                </ListItemButton>
              </ListItem>
            </Link>
            <ListItem disablePadding onClick={() => signOut()}>
              <ListItemButton selected={false} sx={item}>
                <ListItemIcon>
                  <ExitToAppIcon />
                </ListItemIcon>
                <ListItemText>ออกจากระบบ</ListItemText>
              </ListItemButton>
            </ListItem>
            <Divider sx={{ mt: 2 }} />
          </Box>
        </List>
      </Drawer>
  );
}
