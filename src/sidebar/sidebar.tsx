import "./sidebar.css";
import Drawer from "@mui/material/Drawer";
import MuiDrawer from "@mui/material/Drawer";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import PermMediaOutlinedIcon from "@mui/icons-material/PermMediaOutlined";
import { CSSObject, styled, Theme } from "@mui/material/styles";

const drawerWidth = 240;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});
const LgDrawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  variants: [
    {
      props: ({ open }) => open,
      style: {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme),
      },
    },
    {
      props: ({ open }) => !open,
      style: {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme),
      },
    },
  ],
}));
export function Sidebar({ toggleCtrl, controlToggle }: any) {
  const DrawerList = (
    <Box
      sx={{ width: drawerWidth }}
      role="presentation"
      onClick={() => {
        controlToggle(false);
      }}
    >
      <List className="topTitle">
        {["Ireoluwa Kuteyi"].map((text, index) => (
          <ListItem key={text}>
            <ListItemIcon>
              <div className="iconName">IK</div>
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {[
          { text: "New Chat", icon: <RateReviewOutlinedIcon /> },
          { text: "Search Chat", icon: <SearchOutlinedIcon /> },
          { text: "Assets", icon: <PermMediaOutlinedIcon /> },
          {
            text: "Image Generation",
            icon: <i className="fi fi-rs-graphic-style uiIcon"></i>,
          },
          { text: "Chats", icon: <ChatOutlinedIcon /> },
        ].map((item, index) => (
          <ListItem key={index} disablePadding>
            <ListItemButton>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
  return (
    <div className="drawer">
      <LgDrawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
        }}
        open={toggleCtrl}
      >
        {DrawerList}
      </LgDrawer>

      <Drawer
        variant="temporary"
        open={toggleCtrl ? true : false}
        onClose={() => {
          controlToggle(false);
        }}
        sx={{
          display: { xs: "block", sm: "none" },
        }}
      >
        {DrawerList}
      </Drawer>
    </div>

    // <div className={toggleCtrl ? "sidebar" : "sidebarMobile"}>
    //   <div className="top">
    //     <div className={toggleCtrl ? "profileName" : "profileNameMobile"}>
    //       <div className="iconName">IK</div>
    //       <div className={toggleCtrl ? "" : "name"}>Ireoluwa Kuteyi</div>
    //     </div>
    //     <ul className={toggleCtrl ? "items" : "itemsMobile"}>
    //       <li className="deskMenus">
    //         <i className="fi fi-tr-mail-plus-circle"></i>New Chat
    //       </li>
    //       <li className="deskMenus">
    //         <i className="fi fi-tr-search-alt"></i>Search Chat
    //       </li>
    //       <li className="deskMenus">
    //         <i className="fi fi-tr-copy-image"></i>Assets
    //       </li>
    //       <li className="deskMenus">
    //         <i className="fi fi-tr-graphic-style"></i>Image Generation
    //       </li>
    //       <li className="deskMenus">
    //         <i className="fi fi-tr-message-alert"></i>Chats
    //       </li>
    //     </ul>
    //   </div>
    //   <div className="bottom">
    //     <div
    //       className="closeIcon"
    //       onClick={() => {
    //         const close = !toggleCtrl;
    //         controlToggle(close);
    //       }}
    //     >
    //       x
    //     </div>
    //   </div>
    //   <ul className={toggleCtrl ? "mobileItemsDesk" : "mobileItems"}>
    //     <li className="mobileMenus">
    //       <i className="fi fi-tr-mail-plus-circle"></i>
    //     </li>
    //     <li className="mobileMenus">
    //       <i className="fi fi-tr-search-alt"></i>
    //     </li>
    //     <li className="mobileMenus">
    //       <i className="fi fi-tr-copy-image"></i>
    //     </li>
    //     <li className="mobileMenus">
    //       <i className="fi fi-tr-graphic-style"></i>
    //     </li>
    //     <li className="mobileMenus">
    //       <i className="fi fi-tr-message-alert"></i>
    //     </li>
    //   </ul>
    // </div>
  );
}
