import {ActivityIndicator, Image, Pressable, StyleSheet, Text, View} from "react-native";
import Toast from "react-native-toast-message";
import {appColors} from "@/core/appColors.ts";
import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {appTextStyles} from "@/core/AppTextStyles.ts";
import {useAppDispatch, useAppSelector} from "@/AppStore.ts";
import {addToCart, selectProductCount, updateCartQty} from "@/features/cart/cart_slice/CartSlice.ts";
import {QuantityControl} from "@/features/common/components/QuantityControl.tsx";
import {
    addProductToWishlist,
    removeProductFromWishlist,
    selectIsInWishlist,
    selectIsWishlistPending,
} from "@/features/wishlist/presentation/slice/WishlistSlice.ts";

export function ProductCard({product}: { product: Product }) {
    const dispatch = useAppDispatch();
    const productId = product.id || product._id;
    const isInWishlist = useAppSelector(state => selectIsInWishlist(state, productId));
    const isPending = useAppSelector(state => selectIsWishlistPending(state, productId));

    const handleToggleWishlist = async () => {
        if (isInWishlist) {
            const result = await dispatch(removeProductFromWishlist(productId));
            if (removeProductFromWishlist.fulfilled.match(result)) {
                Toast.show({type: 'success', text1: 'Removed from wishlist'});
            } else {
                Toast.show({type: 'error', text1: result.payload ?? 'Failed to remove from wishlist'});
            }
        } else {
            const result = await dispatch(addProductToWishlist(product));
            if (addProductToWishlist.fulfilled.match(result)) {
                Toast.show({type: 'success', text1: 'Added to wishlist'});
            } else {
                Toast.show({type: 'error', text1: result.payload ?? 'Failed to add to wishlist'});
            }
        }
    };

    return (
        <View style={styles.productCard}>
            <Image source={{uri: product.imageCover}} style={styles.productImage} resizeMode="cover"/>
            <Pressable style={[styles.viewWishList, {backgroundColor: isInWishlist ? appColors.blue : 'transparent'}]}
                       onPress={handleToggleWishlist} disabled={isPending}>
                {isPending ? (
                    <ActivityIndicator size="small" color={appColors.blue}/>
                ) : (
                    <Image
                        style={[styles.icWishList, {tintColor: isInWishlist ? appColors.white : appColors.blue}]}
                        source={require("@assets/icons/favourite_selected.png")}
                        // source={
                        //     isInWishlist
                        //         ? require("@assets/icons/favourite_selected.png")
                        //         : require("@assets/icons/favourite_not_selected.png")
                        // }
                    />
                )}
            </Pressable>
            <View style={{padding: 8}}>
                <Text style={{...appTextStyles.darkBlueNormal14, maxWidth: 175,}}
                      numberOfLines={2}>{product.title}</Text>
                <View style={{height: 8}}/>
                <View style={{flexDirection: "row", alignItems: "center"}}>
                    <Text
                        style={appTextStyles.darkBlueNormal14}>EGP {product.priceAfterDiscount ?? product.price}</Text>
                    <View style={{width: 16}}/>
                    {product.priceAfterDiscount && <Text style={{
                        ...appTextStyles.darkBlueNormal12,
                        textDecorationLine: 'line-through'
                    }}>{product.price} EGP</Text>}

                </View>
                <View style={{height: 8}}/>

                <View style={{flexDirection: "row", alignItems: "center", justifyContent: "space-between",}}>
                    <Text>Review ({product.ratingsAverage}) ⭐ </Text>

                </View>
                <View style={{width: "50%"}}>
                    <AddToCardButton product={product}/>
                </View>

            </View>

        </View>
    )
}

function AddToCardButton({product}: { product: Product }) {
    //  useSelector (state => {})
    let count = useAppSelector(state =>
        selectProductCount(state, product.id)
    )
    let dispatch = useAppDispatch();
    if (count === 0) {
        return (
            <Pressable onPress={() => {
                dispatch(addToCart(product))
            }}>
                <Image source={require("@assets/icons/plus_circle.png")}/>
            </Pressable>
        )
    } else {
        return (<QuantityControl
            count={count}
            onDecrease={() => {
                dispatch(updateCartQty({count: count - 1, productId: product.id}))
            }}
            onIncrease={() => {
                dispatch(updateCartQty({count: count + 1, productId: product.id}))
            }}
        />)
    }
}


const styles = StyleSheet.create({
    productCard: {
        margin: 12,
        borderColor: "#0041824D",
        borderWidth: 1,
        borderRadius: 16,
        width: 200,
        height: 260,
        backgroundColor: appColors.white,
    },

    viewWishList: {
        width: 35,
        height: 30,
        position: "absolute",
        borderRadius: 16, alignItems: 'center', justifyContent: 'center',
        right: 8,
        top: 8
    },
    icWishList: {
        width: 20, height: 20
    },

    productImage: {
        height: '50%', width: '100%',
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    }
})