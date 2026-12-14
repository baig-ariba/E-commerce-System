import { calculateDiscount } from "../utils/discountCalculator.js";
import { calculateTax } from "../utils/taxCalculator.js";

export class Product{
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    private sku: string;

    constructor(id:number, title:string, description:string, category:string, price:number, sku:string){
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.price = price;
        this.sku = sku;
    }

    displayDetails(id: number, pArray: Product[]): void {
        for (let p of pArray){
            if(p.id === id){
                console.log(`Title: ${p.title} category: ${p.category} price:${p.price}`);
                break;
            }
            else{
                console.error(new Error("Item with this id doesnot exist"));
            }
        }
    }

    // Worked if the html was not made
    // getPricewithDiscount(id: number, pArray: Product[]): void {
    //     for (let p of pArray){
    //         if(p.id === id){
    //             let discountedPrice  = calculateDiscount(p.price);
    //             console.log(`Discount on ${p.title} is ${discountedPrice}`)
    //         }
    //         else{
    //             console.error(new Error("Item with this id doesnot exist"));
    //         }
    //     }
    // }
    
    getPricewithDiscount(price: number): number {
        let discountedPrice  = calculateDiscount(price);
        return Number((discountedPrice).toFixed(2));
    }

    getPriceWithTax(price:number, category:string): number{
        let taxPrice = calculateTax(price, category);
        return Number((taxPrice).toFixed(2));
    }

    totalPrice(price: number, discount: number, tax: number): number{
        let totalItemPrice = price-discount+tax;
        return Number((totalItemPrice).toFixed(2));
    }
}