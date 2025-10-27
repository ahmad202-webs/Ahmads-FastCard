import CartSlice from "@/recurses/CartSlice";
import CategorySlice from "@/recurses/CategorySlice";
import ProductSlice from "@/recurses/ProductSlice";
import BrandSlice from "@/recurses/BrandSlice";
import { configureStore } from "@reduxjs/toolkit";

export let store = configureStore({
  reducer: {
    productsl: ProductSlice,
    categorysl: CategorySlice,
    cartsl: CartSlice,
    brandsl: BrandSlice,
  },
});
