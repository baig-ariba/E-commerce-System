import { Product } from "../models/Product.js";
import { NetworkError } from "../utils/errorHandler.js";
import { DataError } from "../utils/errorHandler.js";

export async function fetchProducts(): Promise<Product[]> {
    console.log("Getting the Product Catalog...");
    const url = "https://dummyjson.com/products";
    try{
        const response = await fetch(url);
        if(!response.ok){
            throw new NetworkError("[Error]");
        }
        const pList = await response.json();
        const productsList: Product[] = [];
        for (let i = 0; i < pList.products.length; i++) {
            const product = pList.products[i];
            productsList.push(new Product(product.id, product.title, product.description, product.category, product.price, product.sku));
        }
        return productsList;
    }
    catch(error){
        if(error instanceof NetworkError){
            console.error(`[Error]: ${error.message}`)
        }
        else if(error instanceof DataError){
            console.error(`[Error]: ${error.message}`)
        }
        else{
            console.error(`[Error]: Unknown Error`)
        }
        return [];
    }
}