import {ActivityIndicator, FlatList, Image, StyleSheet, Text, View} from "react-native";
import {appTextStyles} from "../../../../../../../core/AppTextStyles.ts";
import {Category} from "../../../../../models/categoriesResponse/CategoriesResponse.ts";
import {useEffect, useState} from "react";
import {getCategories} from "@/features/commerce/api/HomeApis.ts";

export default function CategoriesSection() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        setLoading(true)
        getCategories().then((loadedCategories) => {
            setCategories(loadedCategories);
        }).catch(error => {
            //show err

        }).finally(() => {
            setLoading(false)
        })
    }, [])
    const categoryPairs: Category[][] = []
    // const categories = mockCategoriesResponse.data;
    // for (let i = 0; i < categories.length; i += 2) {
    //     const pair: Category[] = [categories[i]];
    //     if (i+1 < categories.length) {
    //         pair.push(categories[i + 1]);
    //     }
    //     categoryPairs.push(pair);
    // }
    for (let i = 0; i < categories.length;
         i += 2
    ) {
        categoryPairs.push(categories.slice(i, i + 2)
        )
    }
    return (
        <View style={styles.container}>
            <View style={styles.titleRow}>
                <Text style={appTextStyles.darkBlueMedium18}>Categories</Text>
                <Text style={{...appTextStyles.darkBlueNormal12, textDecorationLine: 'underline'}}>View all</Text>
            </View>
            {loading ? <ActivityIndicator/> :  <FlatList
                data={categoryPairs}
                keyExtractor={(_, index) => index.toString()}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                renderItem={({item}) =>
                    <View>
                        <CategoryItem category={item[0]}/>
                        {item[1] && <CategoryItem category={item[1]}/>}
                    </View>}
            />}

        </View>
    )
}

function CategoryItem({category}: { category: Category }) {
    return (<View style={styles.categoryContainer}>
        <Image source={{uri: category.image}} style={styles.categoryImage} resizeMode="stretch"/>
        <Text style={appTextStyles.darkBlueNormal14}>{category.name}</Text>
    </View>)
}

const styles = StyleSheet.create({
    container: {
        margin: 16,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: "space-between",
        alignItems: "center",
        marginHorizontal: 16,
        marginBottom: 10,
    },
    categoryImage: {
        width: 100, height: 100, borderRadius: 50, marginBottom: 6,
    },

    categoryContainer: {
        width: 112, alignItems: 'center',
        marginBottom: 10,
    }
})