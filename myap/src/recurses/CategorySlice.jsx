import { baseApi, MyAxios } from "@/utils/token";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export let GetCategory = createAsyncThunk("get/category", async () => {
  try {
    let { data } = await axios.get(`${baseApi}/Category/get-categories`);
    return data.data;
  } catch (error) {
    console.log(error);
  }
});

export let GetCategoryById = createAsyncThunk("getbyid", async (id) => {
  try {
    let { data } = await axios.get(
      `${baseApi}/Product/get-products?CategoryId=${id}`
    );
    return data.data;
  } catch (error) {
    console.log(error);
  }
});



export let CategorySlice = createSlice({
  name: "categorysl",
  initialState: {
    category: [],
    loading: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(GetCategory.pending, (state, value) => {
        state.loading = true;
      })
      .addCase(GetCategory.fulfilled, (state, value) => {
        state.category = value.payload;
        state.loading = false;
      });
  },
});

export default CategorySlice.reducer;
