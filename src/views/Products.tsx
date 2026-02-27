import { useEffect, useState } from "react"
import type { Product } from "../interfaces/product"

export default function Products() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)

    const getProducts = () => {
        fetch("https://fakestoreapi.com/products")
            .then(res => res.json())
            .then(res => setProducts(res))
    }

    useEffect(() => {
        console.log("Initial render")
        getProducts()
    }, [])

    useEffect(() => {
        console.log("updated")
        setLoading(false)
    }, [products])

    useEffect(() => {
        return () => {
            console.log("Removed")
        }
    }, [])

    return (
        <div>
            <h2>Products</h2>
            {
                loading
                    ? 'Loading'
                    : <ul>
                        {products.map(product => <li key={product.id}>{product.title}</li>)}
                    </ul>
            }
        </div>
    )
}
