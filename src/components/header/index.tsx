"use client";

import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";

export const Header: React.FC = () => {
  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar>
        <Typography variant="h6" component="div">
          Itch EU Pricing Admin
        </Typography>
      </Toolbar>
    </AppBar>
  );
};
