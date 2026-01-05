import { useMemo, useState } from "react";
import { AppContext } from "./AppContext";
import type { ListProps } from "../Utility/DefineTypes";
import {
  CssBaseline,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import { deepPurple } from "@mui/material/colors";


const ThemedApp = ({ children }: ListProps) => {
  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const [auth, setAuth] = useState<boolean>(false);
  const [globalMsg, setGlobalMsg] = useState<string | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [mode, setMode] = useState<"light" | "dark">("dark");

  const theme = useMemo(() => {
    return createTheme({
      palette: {
        mode,
        primary: deepPurple,
      },
    });
  }, [mode]);

  return (
    <ThemeProvider theme={theme}>
      <AppContext.Provider
        value={{
          showForm,
          setShowForm,
          mode,
          setMode,
          auth,
          showDrawer,
          setShowDrawer,
          setAuth,
          globalMsg,
          setGlobalMsg,
        }}
      >
        {children}

        <CssBaseline />
      </AppContext.Provider>
    </ThemeProvider>
  );
};

export default ThemedApp;
