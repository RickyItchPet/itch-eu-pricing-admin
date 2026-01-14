"use client";

import { Box, MenuItem, Select, TextField } from "@mui/material";
import { Create } from "@refinedev/mui";
import { useForm } from "@refinedev/react-hook-form";
import { Controller } from "react-hook-form";

type PriceFormValues = {
  id?: number | string;
  sku: string;
  market?: string | null;
  currency: string;
  cadence?: string | null;
  price: number;
  isActive: boolean;
  validFrom?: string | null;
  validTo?: string | null;
};

export default function PriceCreate() {
  const {
    saveButtonProps,
    refineCore: { formLoading },
    register,
    control,
    formState: { errors },
  } = useForm<PriceFormValues>({
    refineCoreProps: { resource: "prices" },
    defaultValues: {
      currency: "EUR",
      isActive: true,
    },
  });

  return (
    <Create isLoading={formLoading} saveButtonProps={saveButtonProps}>
      <Box
        component="form"
        sx={{ display: "flex", flexDirection: "column" }}
        autoComplete="off"
      >
        <TextField
          {...register("sku", { required: "This field is required" })}
          error={!!errors.sku}
          margin="normal"
          fullWidth
          InputLabelProps={{ shrink: true }}
          type="text"
          label="SKU"
        />

        <TextField
          {...register("market")}
          error={!!errors.market}
          margin="normal"
          fullWidth
          InputLabelProps={{ shrink: true }}
          type="text"
          label="Market"
        />

        <Controller
          name="currency"
          control={control}
          render={({ field }) => (
            <Select {...field} value={field.value || "EUR"} label="Currency">
              <MenuItem value="EUR">EUR</MenuItem>
              <MenuItem value="GBP">GBP</MenuItem>
            </Select>
          )}
        />

        <TextField
          {...register("cadence")}
          error={!!errors.cadence}
          margin="normal"
          fullWidth
          InputLabelProps={{ shrink: true }}
          type="text"
          label="Cadence"
        />

        <TextField
          {...register("price", {
            required: "This field is required",
            valueAsNumber: true,
          })}
          error={!!errors.price}
          margin="normal"
          fullWidth
          InputLabelProps={{ shrink: true }}
          type="number"
          label="Price"
        />

        <Controller
          name="isActive"
          control={control}
          render={({ field }) => (
            <Select {...field} value={field.value ?? true} label="Active">
              <MenuItem value={true as any}>Yes</MenuItem>
              <MenuItem value={false as any}>No</MenuItem>
            </Select>
          )}
        />

        <TextField
          {...register("validFrom")}
          error={!!errors.validFrom}
          margin="normal"
          fullWidth
          InputLabelProps={{ shrink: true }}
          type="date"
          label="Valid From"
        />

        <TextField
          {...register("validTo")}
          error={!!errors.validTo}
          margin="normal"
          fullWidth
          InputLabelProps={{ shrink: true }}
          type="date"
          label="Valid To"
        />
      </Box>
    </Create>
  );
}
