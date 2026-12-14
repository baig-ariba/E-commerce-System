export function calculateDiscount(price: number): number{
    return Number((price * .10).toFixed(2));   
}