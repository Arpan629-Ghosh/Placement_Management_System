import { createAsyncThunk } from "@reduxjs/toolkit";

/** Shape of an API error payload used by rejected async actions. */
export type ApiError = { message?: string };

export const createAppAsyncThunk = createAsyncThunk.withTypes<{
  rejectValue: ApiError;
}>();
