"use client";

import CssBaseline from "@mui/material/CssBaseline";
import GlobalStyles from "@mui/material/GlobalStyles";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import React, { type PropsWithChildren, createContext } from "react";

export const ColorModeContext = createContext({
  mode: "light",
  setMode: () => {},
});

const itchPink = "#ff8083";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: itchPink,
      contrastText: "#fff",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          color: "#fff",
        },
      },
    },
  },
});

export const ColorModeContextProvider: React.FC<PropsWithChildren> = ({
  children,
}) => {
  return (
    <ColorModeContext.Provider value={{ mode: "light", setMode: () => {} }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles styles={{ html: { WebkitFontSmoothing: "auto" } }} />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
};
