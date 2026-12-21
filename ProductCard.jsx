
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function ProductCard({ product }) {

    const { addToCart } = useCart()

    return (

        <div className="product-card">

            <Link to={`/product/${product.id}`}>

                <img
                    src={product.image}
                    alt={product.title}
                />

                <h3>{product.title}</h3>

            </Link>

            <p>${product.price.toFixed(2)}</p>

            <p>
                ⭐ {product.rating?.rate} / 5
            </p>

            <button onClick={() => addToCart(product)}>
                Add to Cart
            </button>

            <Link to={`/product/${product.id}`}>
                View Details
            </Link>

        </div>

    )
}

export default ProductCard
