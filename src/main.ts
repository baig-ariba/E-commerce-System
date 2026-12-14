import { calculateTax } from "./utils/taxCalculator.js";
import { Product } from "./models/Product.js";
import { DataError } from "./utils/errorHandler.js";
import { NetworkError } from "./utils/errorHandler.js";
import { fetchProducts } from "./services/apiService.js";

const fetchInventoryBtn = document.querySelector<HTMLButtonElement>(".fetchInventory")
const inventory = document.querySelector<HTMLTableElement>("#inventory");

async function displayProducts(): Promise<void>{
    if(!inventory){
        return;
    }
    try{
        const product: Product[] = await fetchProducts();
        inventory.innerHTML = "";
        if(product.length === 0){
            throw new DataError("[Error]");
        }
        else{
            inventory.innerHTML = "";      
            for (let i=0; i<product.length; i++){
                const newRow = document.createElement("tr");
                  const item = product[i];
                if (!item) continue;
                let tPrice: number = item.getPricewithDiscount(item.price);
                let dPrice: number = item.getPriceWithTax(item.price, item.category);
                let totPrice: number = item.totalPrice(item.price, dPrice, tPrice);
                let productDetails = [item.id, item.title, item.description, item.category, item.price, dPrice, tPrice, totPrice];
                let j=0;
                for(let p of productDetails){
                    const cell = document.createElement("td");
                    if(typeof p === "number"){
                        if(j===0){
                            cell.textContent = `${p}`; 
                        }
                        else{
                            cell.textContent = `$${p}`; 
                        }
                        j++;
                    }
                    else{
                        cell.textContent = String(p ?? "");           
                    }
                    newRow.appendChild(cell);
                }
                inventory?.appendChild(newRow);
            }
        }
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

fetchInventoryBtn?.addEventListener("click", ()=>{
    alert("Loading inventory!");
    displayProducts();
    fetchInventoryBtn.style.display = "none";
})