import {ActivityIndicator, FlatList,     StyleSheet, Text, View} from "react-native";
import {appTextStyles} from "../../../../../../../core/AppTextStyles.ts";
import { Product} from "../../../../../models/products_response/ProductsResponse.ts";
 import {useEffect, useState} from "react";
 import {  getProducts} from "@/features/commerce/api/HomeApis.ts";
import {ProductCard} from "@/features/common/components/ProductCard.tsx";

export default function ProductsSection() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        setLoading(true)
        getProducts().then((loadedProduct) => {
            setProducts(loadedProduct);
        }).catch(error => {
            //show err

        }).finally(() => {
            setLoading(false)
        })
    }, [])
    return (
        <View style={styles.containerScreen}>
            <View style={styles.titleRow}>
                <Text style={appTextStyles.darkBlueMedium18}>Top selling</Text>

            </View>
            {loading?<ActivityIndicator/>:  <FlatList data={ products}
                                                      renderItem={
                                                          ({item}) => <ProductCard product={item}/>
                                                      }
                                                      keyExtractor={(item, index) => index.toString()}
                                                      horizontal={true}
                                                      showsHorizontalScrollIndicator={false}

            />}

        </View>
    )
}


const styles = StyleSheet.create({

    containerScreen: {
        //  height: "100%",
    },

    titleRow: {
        flexDirection: 'row',
        justifyContent: "space-between",
        alignItems: "center",
        marginHorizontal: 16,
        marginBottom: 10,
    },
})