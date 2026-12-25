import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {CartEntry, CartResponse} from "@/features/cart/models/CardResponse.ts";
import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {RootState} from "@/AppStore.ts";

interface CartState {
    response: CartResponse
}

const initialState: CartState = {
    response: {
        cartId: "",

        numOfCartItems: 0,
        status: "",
        data: {

            _id: "",
            cartOwner: "",
            products: [],
            totalCartPrice: 0,
        },
    }

}
const cartSlice = createSlice({
    name: "cart",
    initialState: initialState,
    reducers: {
        addToCart: (state,
                    action: PayloadAction<Product>) => {
            const product = action.payload
            const cartEntries = state.response.data.products
            const cartEntry = cartEntries.find((item) => item.product._id === product.id)
            if (cartEntry) {
                cartEntry.count += 1;
            } else {
                cartEntries.push({
                    _id: "", count: 1, price: product.price, product: product,

                });
            }
        }
        , updateCartQty: (state,
                          action: PayloadAction<{ count: number, productId: string }>) => {
            const {productId, count} = action.payload
            const cartEntries = state.response.data.products
            const cartEntry = cartEntries.find((item) => item.product._id === productId)
            if (cartEntry) {
                cartEntry.count = count;
            }


        },
        removeFromCart: (state,
                         action: PayloadAction<Product>) => {
            const product = action.payload
            const cartEntries = state.response.data.products
            const cartEntry = cartEntries.find((item) => item.product._id === product._id)
            if (cartEntry) {
                state.response.data.products = cartEntries.filter((item) => item.product._id !== product._id)
            }


        },
    }
});
export default cartSlice.reducer;
export const {addToCart, updateCartQty, removeFromCart} = cartSlice.actions;
export const selectProductCount = (state: RootState, productId: string) =>
    state.cart.response.data.products.find((item: CartEntry) => item.product.id === productId)?.count ?? 0
