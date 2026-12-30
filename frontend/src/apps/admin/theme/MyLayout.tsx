import {
  AppBar,
  AppBarProps,
  TitlePortal,
  Layout,
  LayoutProps,
} from "react-admin";
import { Typography, Box } from "@mui/material";
import { Logo } from "@core/logo/Logo";
import { MyMenu } from "./MyMenu";

export const MyAppBar = (props: AppBarProps) => (
  <AppBar {...props} color="secondary">
    {/* minWidth 0 lets the texts give way, so the buttons on the right stay on a phone. */}
    <Box sx={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center" }}>
      <Logo
        style={{
          height: "32px",
          width: "32px",
          marginRight: "12px",
        }}
      />

      <Typography
        variant="h6"
        color="inherit"
        noWrap
        sx={{
          minWidth: 0,
          fontWeight: 100,
          letterSpacing: ".1rem",
          textTransform: "uppercase",
          marginRight: { sm: 1, md: "10em" },
          // No room for it on a phone.
          display: { xs: "none", sm: "block" },
        }}
      >
        Billedapparat
      </Typography>
      {/* Inline, so that a long title ends in an ellipsis. */}
      <TitlePortal
        sx={{
          minWidth: 0,
          "& .RaConfigurable-root": { display: "inline" },
        }}
      />
    </Box>
  </AppBar>
);

export const MyLayout = (props: LayoutProps) => (
  <Layout {...props} appBar={MyAppBar} menu={MyMenu} />
);
