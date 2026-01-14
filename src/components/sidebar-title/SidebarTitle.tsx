"use client";

import Image from "next/image";
import { Box, Typography } from "@mui/material";
import Link from "next/link";

export function SidebarTitle() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        px: 2,
        py: 1.5,
      }}
    >
      <Link href="/">
        <Image src="/Itch-Logo.svg" alt="Itch" width={40} height={28} />
      </Link>
    </Box>
  );
}
