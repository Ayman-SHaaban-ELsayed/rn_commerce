import {configureStore} from "@reduxjs/toolkit";
import cartSlice from "@/features/cart/cart_slice/CartSlice.ts";
import wishlistSlice from "@/features/wishlist/presentation/slice/WishlistSlice.ts";
import {useDispatch, useSelector} from "react-redux";

export const appStore = configureStore({
    reducer: {
        cart: cartSlice,
        wishlist: wishlistSlice
    }
});
export type RootState = ReturnType<typeof appStore.getState>;
export type AppDispatch = typeof appStore.dispatch;
export const useAppSelector = useSelector.withTypes<RootState>()
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();