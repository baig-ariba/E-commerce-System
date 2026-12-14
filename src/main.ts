import { calculateTax } from "./utils/taxCalculator.js";
import { Product } from "./models/Product.js";
import { DataError } from "./utils/errorHandler.js";
import { NetworkError } from "./utils/errorHandler.js";
import { fetchProducts } from "./services/apiService.js";

async function displayProducts(): Promise<void>{
    const product: Product[] = await fetchProducts();
    try{
        if(product.length === 0){
            throw new DataError("[Error]");
        }
        else{      
            for(let p of product){
                console.log(`${p.id} \t ${p.title} \t\t ${p.category}`);
            }}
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
    }
}

displayProducts();