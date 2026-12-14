export function calculateTax(price: number, category: string): number{
    if(category === "groceries"){
        return Number((price*.03).toFixed(2));
    }
    else{
        return Number((price*.0475).toFixed(2));
    }
}