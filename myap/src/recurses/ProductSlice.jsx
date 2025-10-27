import { baseApi } from "@/utils/token";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export let GetProduct = createAsyncThunk("get/product",async () => {
    try {
        let { data } = await axios.get(`${baseApi}/Product/get-products`);
        return data.data.products;
    } catch (error) {
        console.log(error);
    }
})

export let MaxPrice = createAsyncThunk("MaxPrice", async (id) => {
  try {
    let { data } = await axios.get(
      `${baseApi}/Product/get-products?MaxPrice=${id}`
    );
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
    return data.data.products;
  } catch (error) {
    console.log(error);
  }
});
export let GetBrendById = createAsyncThunk("getcategorybyid", async (id) => {
  try {
    let { data } = await axios.get(
      `${baseApi}/Product/get-products?BrandId=${id}`
    );
    return data.data.products;
  } catch (error) {
    console.log(error);
  }
});



export let ProductSlice = createSlice({
    name: "productsl",
    initialState: {
        product: [],
        loading: false,
    },
    extraReducers: (builder) => {
        builder
            .addCase(GetProduct.pending, (state, value) => {
                state.loading = true;
            })
            .addCase(GetProduct.fulfilled, (state, value) => {
                state.product = value.payload;
                state.loading = false;
            })
            .addCase(GetCategoryById.pending, (state, value) => {
                state.loading = true;
            })
            .addCase(GetCategoryById.fulfilled, (state, value) => {
                state.product = value.payload;
                state.loading = false;
            })
            .addCase(GetBrendById.fulfilled, (state, value) => {
                state.product = value.payload;
                state.loading = false;
            })
    }
})


export default ProductSlice.reducer