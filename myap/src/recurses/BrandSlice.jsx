import { baseApi, MyAxios, token } from "@/utils/token";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

export let GetBrands = createAsyncThunk("get/brand", async () => {
  try {
    let { data } = await axios.get(`${baseApi}/Brand/get-brands`);
    return data.data;
  } catch (error) {
    console.log(error);
  }
});

const sId = jwtDecode(token);

export const GetByIdUser = createAsyncThunk("brandsl/GetByIdUser", async () => {
  try {
    let { data } = await MyAxios.get(
      `/UserProfile/get-user-profile-by-id?id=${sId.sid}`
    );
  
    
    return data.data;
  } catch (error) {
    console.log(error);
  }
});

export let EditUser = createAsyncThunk("put/user", async (formdata) => {
  try {
    let { data } = await MyAxios.put(
      `/UserProfile/update-user-profile`,
      formdata
    );
    
    
    return data
  } catch (error) {
    console.log(error);
  }
});

let BrandSlice = createSlice({
  name: "brandsl",
  initialState: {
    brand: [],
    loading: false,
    UserById:{}
  },
  extraReducers: (builder) => {
    builder
      .addCase(GetBrands.pending, (state, value) => {
        state.loading = true;
      })
      .addCase(GetBrands.fulfilled, (state, value) => {
        state.brand = value.payload;
        state.loading = false;
      })
      .addCase(GetByIdUser.fulfilled, (state, { payload }) => {
        state.UserById = payload;
        state.loading = false;
      })
      .addCase(EditUser.fulfilled, (state, value) => {
        state.UserById=value.payload
      });
  },
});

export default BrandSlice.reducer;
