import { createContext } from "react";
import type { AppContent } from "../Utility/DefineTypes";

export const AppContext = createContext<AppContent>({
    showForm : false,
    setShowForm: () => {},
    mode : "dark",
    setMode : () => {},
    auth : false,
    setAuth : () => {},
    showDrawer : false,
    setShowDrawer : () => {},
    globalMsg : null,
    setGlobalMsg : () => {}
});
