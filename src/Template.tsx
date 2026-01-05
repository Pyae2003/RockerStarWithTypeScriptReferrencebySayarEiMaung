import { Box, Container, Snackbar } from "@mui/material";
import { useApp } from "./components/useApp";
import Header from "./components/Header";
import AppDrawer from "./components/AppDrawer";
import { Outlet } from "react-router-dom";

const Template: React.FC = () => {
  const { globalMsg, setGlobalMsg ,showDrawer} = useApp();

  return (
    <Box>
      <Header/>
      { !!showDrawer && ( <AppDrawer/>)}
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Outlet />
      </Container>
      <Snackbar
        anchorOrigin={{ horizontal: "center", vertical: "bottom" }}
        open={Boolean(globalMsg)}
        autoHideDuration={6000}
        onClose={() => setGlobalMsg(null)}
        message={globalMsg}
      />
    </Box>
  );
};

export default Template;
