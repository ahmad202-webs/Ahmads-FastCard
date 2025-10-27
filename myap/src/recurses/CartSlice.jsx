import { baseApi, MyAxios, token } from "@/utils/token";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export let PostCartSlice = createAsyncThunk("post/cart", async (id) => {
  try {
    let { data } = await axios.post(
      `${baseApi}/Cart/add-product-to-cart?id=${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return data.data;
  } catch (error) {
    console.log(error);
  }
});

export const GetCartSlice = createAsyncThunk(
  "cartsl/GetCartSlice",
  async () => {
    try {
      const { data } = await MyAxios.get("/Cart/get-products-from-cart");
      return data.data;
    } catch (error) {
      console.log(error);
    }
  }
);

export const inc = createAsyncThunk("cnt++",async (id,{dispatch}) => {
  try {
     await MyAxios.put(`${baseApi}/Cart/increase-product-in-cart?id=${id}`);
    dispatch(GetCartSlice())
  } catch (error) {
    console.log(error);
  }
})

export const dec = createAsyncThunk("cnt--",async (id,{dispatch}) => {
  try {
     await MyAxios.put(`${baseApi}/Cart/reduce-product-in-cart?id=${id}`);
    dispatch(GetCartSlice())
  } catch (error) {
    console.log(error);
  }
})

export const clear = createAsyncThunk("clear",async (id,{dispatch}) => {
  try {
    await MyAxios.delete(`${baseApi}/Cart/clear-cart`);
    dispatch(GetCartSlice())
  } catch (error) {
    console.log(error);
  }
})

export let CartSlice = createSlice({
  name: "cartsl",
  initialState: {
    cart: [],
    loading: false,
    TotalPrice:null
  },
  extraReducers: (builder) => {
    builder
      .addCase(GetCartSlice.pending, (state, value) => {
        state.loading = true;
      })
      .addCase(GetCartSlice.fulfilled, (state, value) => {
        state.cart = value.payload;
        state.loading = false;
        state.TotalPrice = value.payload[0]?.totalPrice
      });
  },
});

export default CartSlice.reducer;
