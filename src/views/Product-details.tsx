import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import type { Product } from "../interfaces/product"

export default function ProductDetails() {
    const { id } = useParams()

    const [product, setProduct] = useState<Product>({} as Product)
    const [loading, setLoading] = useState<boolean>(true)

    const getProduct = () => {
        fetch("https://fakestoreapi.com/products/" + id)
            .then(res => res.json())
            .then(res => setProduct(res))
    }

    useEffect(() => {
        console.log("Initial render")
        getProduct()
    }, [])

    useEffect(() => {
        console.log("updated")
        setLoading(false)
    }, [product])

    return (
        <div>
            {
                loading ? "Loading ..." :
                    <div>
                        Title : {product.title}
                        <img src={product.image} alt={product.title} />
                        <p>Description : {product.description}</p>
                        Product-details {id}</div>
            }
        </div>
    )
}
