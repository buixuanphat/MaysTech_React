import axios from "axios";

const BASE_URL = "http://localhost:8080/maystech";

export const endpoint = {
    getProductList: "/products",
    product: (productId) => `/products/${productId}`,
    createProduct: "/products",
    getProductCanAddSale: "/products/sale",

    getCategoryList: "/categories",
    getCategoryById: (id) =>  `/categories/${id}`,
    createCategory: "/categories",
    updateCategory: (id) => `/categories/${id}`,
    deleteCategory: (id) => `/categories/${id}`,

    getDeliverieListByStatus: (status) => `/deliveries/all/${status}`,
    updateStatus: (id) => `/deliveries/${id}`,
    cancel: (id) => `deliveries/cancel/${id}`,
    ignore: (id) => `deliveries/ignore/${id}`,

    getBrandList: "/brands",
    updateBrand: (id) => `/brands/${id}`,
    createBrand: "/brands",
    deleleBrand: (id)=> `/brands/${id}`,
    getBrandById: (id) => `/brands/${id}`,

    getProductImageList: (productId) => `product-image/${productId}`,
    deleteProductImage: (id) => `product-image/${id}`,  
    postImage: "/product-image",

    getAllSale : "/sales",
    createSale : "/sales",
    createSaleDetail: "/sale-details",
    deleteSale: (id) => `sales/${id}`,
    getSaleById: (id) => `sales/${id}`,
    getDetailSale: (id) => `/sale-details/${id}`,
    updateSale: (id) => `/sales/${id}`,
    deleteSaleDetail: (id) => `/sale-details/${id}`,

    productRevenue: "/stats/product",
    dailyRevenue: "/stats/daily",
    monthlyRevenue: "/stats/monthly",
    yearlyRevenue: "/stats/yearly",

    getProductHighLight: "/product-highlight",
    addProductHighLight: "/product-highlight",
    deleteProductHighLight:(id)=> `/product-highlight/${id}`

};


export default axios.create({
    baseURL: BASE_URL
});
