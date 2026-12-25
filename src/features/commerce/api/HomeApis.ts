import {CategoriesResponse, Category} from "@/features/commerce/models/categoriesResponse/CategoriesResponse.ts";
import {Product, ProductsResponse} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {apiClient} from "@/core/ApiClient.ts";

export async function getCategories(): Promise<Category[]> {
    const response = apiClient.get<CategoriesResponse>('categories')
    return (await response).data.data
}

export async function getProducts(): Promise<Product[]> {
    const response=apiClient.get<ProductsResponse>('products')
    return (await response).data.data

}