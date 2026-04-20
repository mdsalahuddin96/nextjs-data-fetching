import ProductCard from "@/components/ProductCard";
const getProducts=async()=>{
    const res=await fetch('http://localhost:4000/products')
    if(!res.ok){
        throw new Error('Failed to fetch products')
    }
    return res.json();
}

// const getProducts=async()=>{
//     const res=await fetch('http://localhost:4000/porducts',{next:{revalidate:5}})
//     if(!res.ok){
//         throw new Error('Failed to fetch products')
//     }
//     return res.json();
// }
// const getProducts=async()=>{
//     const res=await fetch('http://localhost:4000/porducts',{cache:'force-cache'})
//     if(!res.ok){
//         throw new Error('Failed to fetch products')
//     }
//     return res.json();
// }

// const getProducts=async()=>{
//     const res=await fetch('http://localhost:4000/porducts',{cache:'no-store'})
//     if(!res.ok){
//         throw new Error('Failed to fetch products')
//     }
//     return res.json();
// }

const ProductPage =async () => {
    const products=await getProducts()

    return (
        <div className="grid grid-cols-3 gap-4">
            {products.map(product=><ProductCard key={product.id} product={product}></ProductCard>)}
        </div>
    );
};

export default ProductPage;