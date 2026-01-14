"use client";

import React from "react";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { DeleteButton, EditButton, List, useDataGrid } from "@refinedev/mui";

export default function PricesList() {
  const { dataGridProps } = useDataGrid({
    resource: "prices",
    syncWithLocation: true,
  });

  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const columns = React.useMemo<GridColDef[]>(
    () => [
      {
        field: "id",
        headerName: "ID",
        type: "number",
        minWidth: 60,
        display: "flex",
      },
      { field: "sku", headerName: "SKU", minWidth: 220, display: "flex" },
      { field: "market", headerName: "Market", minWidth: 120, display: "flex" },
      {
        field: "currency",
        headerName: "Currency",
        minWidth: 110,
        display: "flex",
      },
      {
        field: "cadence",
        headerName: "Cadence",
        minWidth: 140,
        display: "flex",
      },
      {
        field: "price",
        headerName: "Price",
        type: "number",
        minWidth: 110,
        display: "flex",
      },
      {
        field: "isActive",
        headerName: "Active",
        type: "boolean",
        minWidth: 90,
        display: "flex",
      },
      {
        field: "validFrom",
        headerName: "Valid From",
        minWidth: 140,
        display: "flex",
      },
      {
        field: "validTo",
        headerName: "Valid To",
        minWidth: 140,
        display: "flex",
      },
      {
        field: "actions",
        headerName: "Actions",
        align: "right",
        headerAlign: "right",
        minWidth: 120,
        sortable: false,
        display: "flex",
        renderCell: ({ row }) => (
          <>
            <EditButton hideText recordItemId={row.id} />
            <DeleteButton hideText recordItemId={row.id} />
          </>
        ),
      },
    ],
    []
  );

  return (
    <List>
      {mounted ? <DataGrid {...dataGridProps} columns={columns} /> : null}
    </List>
  );
}
