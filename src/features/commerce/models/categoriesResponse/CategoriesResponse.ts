import {Metadata} from "../common/MetaData.ts";

export interface CategoriesResponse {
    results: number
    metadata: Metadata
    data: Category[]
}


export interface Category {
    _id: string
    name: string
    slug: string
    image: string
    createdAt: string
    updatedAt: string
}

////////
export interface CategoriesResponse {
    results: number;
    metadata: Metadata;
    data: Category[];
}


export interface Category {
    _id: string;
    name: string;
    slug: string;
    image: string;
    createdAt: string;
    updatedAt: string;
    category?: string;
}

export const mockCategoriesResponse: CategoriesResponse = {
    results: 6,
    metadata: {
        currentPage: 1,
        numberOfPages: 1,
        limit: 40,
    },
    data: [
        {
            _id: "6439d5b90049ad0b52b90051",
            name: "Music",
            slug: "music",
            image: "https://ecommerce.routemisr.com/Route-Academy-categories/1681511964020.jpeg",
            createdAt: "2023-04-14T22:49:24.452Z",
            updatedAt: "2023-04-14T22:49:24.452Z",
        },
        {
            _id: "6439d58a0049ad0b52b9004f",
            name: "Men's Fashion",
            slug: "men's-fashion",
            image: "https://ecommerce.routemisr.com/Route-Academy-categories/1681511865180.jpeg",
            createdAt: "2023-04-14T22:47:46.355Z",
            updatedAt: "2023-04-14T22:47:46.355Z",
        },
        {
            _id: "6439d41c67d9aa4ca97064d5",
            name: "Women's Fashion",
            slug: "women's-fashion",
            image: "https://gshock.casio.com/content/casio/locales/mea/ar/brands/gshock/products/land/_jcr_content/root/responsivegrid/container_1983787584/container_1975693142/content_panel_list/content_panel_202309271032547347/image.casiocoreimg.jpeg/1706581864441/og-w800h800-notext.jpeg",
            createdAt: "2023-04-14T22:41:40.710Z",
            updatedAt: "2023-04-14T22:41:40.710Z",
        },
        {
            _id: "6439d30b67d9aa4ca97064b6",
            name: "SuperMarket",
            slug: "supermarket",
            image: "https://gshock.casio.com/content/casio/locales/mea/ar/brands/gshock/products/land/_jcr_content/root/responsivegrid/container_1983787584/container_1975693142/content_panel_list/content_panel_202312281029085978/image.casiocoreimg.jpeg/1706582161722/og-w800h800-notext.jpeg",
            createdAt: "2023-04-14T22:37:07.870Z",
            updatedAt: "2023-04-14T22:37:07.870Z",
        },
        {
            _id: "6439d2f467d9aa4ca97064a8",
            name: "Baby & Toys",
            slug: "baby-and-toys",
            image: "https://gshock.casio.com/content/dam/casio/product-info/translations/en/timepiece/product/watch/G/GW/GWG/gwg-b1000-1a3/assets/GWG-B1000-1A3.png.transform/product-panel/image.png",
            createdAt: "2023-04-14T22:36:44.971Z",
            updatedAt: "2023-04-14T22:36:44.971Z",
        },
        {
            _id: "6439d2d167d9aa4ca970649f",
            name: "Home",
            slug: "home",
            image: "https://www.casio.com/content/dam/casio/product-info/locales/mea/ar/timepiece/product/watch/G/GB/gbm/gbm-2100lxb-1a2/assets/GBM-2100LXB-1A2_kv.jpg.transform/product-panel/image.jpg",
            createdAt: "2023-04-14T22:36:01.788Z",
            updatedAt: "2023-04-14T22:36:01.788Z",
        }, {
            _id: "6439d5b90049ad0b52b90051",
            name: "Music",
            slug: "music",
            image: "https://ecommerce.routemisr.com/Route-Academy-categories/1681511964020.jpeg",
            createdAt: "2023-04-14T22:49:24.452Z",
            updatedAt: "2023-04-14T22:49:24.452Z",
        },
        {
            _id: "6439d58a0049ad0b52b9004f",
            name: "Men's Fashion",
            slug: "men's-fashion",
            image: "https://ecommerce.routemisr.com/Route-Academy-categories/1681511865180.jpeg",
            createdAt: "2023-04-14T22:47:46.355Z",
            updatedAt: "2023-04-14T22:47:46.355Z",
        },
        {
            _id: "6439d41c67d9aa4ca97064d5",
            name: "Women's Fashion",
            slug: "women's-fashion",
            image: "https://gshock.casio.com/content/casio/locales/mea/ar/brands/gshock/products/land/_jcr_content/root/responsivegrid/container_1983787584/container_1975693142/content_panel_list/content_panel_202309271032547347/image.casiocoreimg.jpeg/1706581864441/og-w800h800-notext.jpeg",
            createdAt: "2023-04-14T22:41:40.710Z",
            updatedAt: "2023-04-14T22:41:40.710Z",
        },
        {
            _id: "6439d30b67d9aa4ca97064b6",
            name: "SuperMarket",
            slug: "supermarket",
            image: "https://gshock.casio.com/content/casio/locales/mea/ar/brands/gshock/products/land/_jcr_content/root/responsivegrid/container_1983787584/container_1975693142/content_panel_list/content_panel_202312281029085978/image.casiocoreimg.jpeg/1706582161722/og-w800h800-notext.jpeg",
            createdAt: "2023-04-14T22:37:07.870Z",
            updatedAt: "2023-04-14T22:37:07.870Z",
        },
        {
            _id: "6439d2f467d9aa4ca97064a8",
            name: "Baby & Toys",
            slug: "baby-and-toys",
            image: "https://gshock.casio.com/content/dam/casio/product-info/translations/en/timepiece/product/watch/G/GW/GWG/gwg-b1000-1a3/assets/GWG-B1000-1A3.png.transform/product-panel/image.png",
            createdAt: "2023-04-14T22:36:44.971Z",
            updatedAt: "2023-04-14T22:36:44.971Z",
        },
        {
            _id: "6439d2d167d9aa4ca970649f",
            name: "Home",
            slug: "home",
            image: "https://www.casio.com/content/dam/casio/product-info/locales/mea/ar/timepiece/product/watch/G/GB/gbm/gbm-2100lxb-1a2/assets/GBM-2100LXB-1A2_kv.jpg.transform/product-panel/image.jpg",
            createdAt: "2023-04-14T22:36:01.788Z",
            updatedAt: "2023-04-14T22:36:01.788Z",
        },  {
            _id: "6439d2d167d9aa4ca970649f",
            name: "Home",
            slug: "home",
            image: "https://www.casio.com/content/dam/casio/product-info/locales/mea/ar/timepiece/product/watch/G/GB/gbm/gbm-2100lxb-1a2/assets/GBM-2100LXB-1A2_kv.jpg.transform/product-panel/image.jpg",
            createdAt: "2023-04-14T22:36:01.788Z",
            updatedAt: "2023-04-14T22:36:01.788Z",
        },
    ],
};