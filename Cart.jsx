
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Cart() {

    const {
        cart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        totalPrice
    } = useCart()

    if (cart.length === 0) {
        return (
            <div className="message">
                <h2>Your Cart is Empty!</h2>
                <Link to="/">Continue Shopping</Link>
            </div>
        )
    }

    return (
        <div className="container">

            <h1>Shopping Cart</h1>

            {cart.map(item => (

                <div className="cart-item" key={item.id}>

                    <img src={item.image} alt={item.title} />

                    <div>
                        <h3>{item.title}</h3>

                        <p>Price: ${item.price.toFixed(2)}</p>

                        <p>
                            Item Total: $
                            {(item.price * item.quantity).toFixed(2)}
                        </p>

                        <button onClick={() => decreaseQty(item.id)}>
                            -
                        </button>

                        <span className="quantity">
                            {item.quantity}
                        </span>

                        <button onClick={() => increaseQty(item.id)}>
                            +
                        </button>

                        <button onClick={() => removeFromCart(item.id)}>
                            Remove
                        </button>

                    </div>

                </div>

            ))}

            <h2>Grand Total: ${totalPrice.toFixed(2)}</h2>

            <Link to="/">Continue Shopping</Link>

        </div>
    )
}

export default Cart
