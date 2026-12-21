
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function ProductDetails() {

    const { id } = useParams()
    const { addToCart } = useCart()

    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {

        setLoading(true)
        setError('')

        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Product not found')
                }
                return response.json()
            })
            .then(data => {
                if (!data || !data.id) {
                    throw new Error('Product not found')
                }
                setProduct(data)
            })
            .catch(() => {
                setError('Unable to load product details.')
            })
            .finally(() => {
                setLoading(false)
            })

    }, [id])

    if (loading) {
        return <h2 className="message">Loading Product...</h2>
    }

    if (error || !product) {
        return (
            <div className="message">
                <h2>{error || 'Product not found'}</h2>
                <Link to="/">Back to Home</Link>
            </div>
        )
    }

    return (

        <div className="container">

            <div className="product-details">

                <img
                    src={product.image}
                    alt={product.title}
                />

                <div>

                    <h1>{product.title}</h1>

                    <h2>${product.price.toFixed(2)}</h2>

                    <p>{product.description}</p>

                    <p>Category: {product.category}</p>

                    <p>
                        Rating: {product.rating?.rate} / 5
                    </p>

                    <p>
                        Reviews: {product.rating?.count}
                    </p>

                    <button onClick={() => addToCart(product)}>
                        Add to Cart
                    </button>

                    <br /><br />

                    <Link to="/cart">
                        Go to Cart
                    </Link>

                </div>

            </div>

        </div>
    )
}

export default ProductDetails
