
import { useNavigate } from "react-router-dom"
import { usecart } from "../context/Cartcontext"
import "./AddCart.css"
function AddCart() {
    const navigate = useNavigate()
    const { cartproduct, removecart, totalPrice } = usecart()
    return (
        <section className="cart-page">
            <h1>My Shopping Cart</h1>
            {cartproduct.length === 0 ? (
                <section className="cart-empty">
                    <h2>Empty</h2>
                    <button className="cart-btn" onClick={()=>navigate("/")}>Continue Shopping</button>
                </section>
            ) : (
                <section className="cart-layout">
                    <section className="cart-products">
                        {cartproduct.map((item) => (
                            <section className="cart-product">
                                <section className="cart-product-image">
                                    <img src={item.image} alt="" />
                                </section>

                                <section className="cart-product-info">
                                    <h3>{item.title}</h3>
                                    <p>Price:${item.price}</p>
                                    <p>Size:{item.size}</p>
                                    <p>Color:{item.color}</p>
                                    <section className="cart-quantity">
                                        <p>Quantity:{item.quantity}</p>
                                    </section>
                                    <p className="cart-subtotal">Subtotal:${Number(item.price) * item.quantity}</p>
                                    <button className="cart-btn" onClick={() => { removecart(item.id) }} >Remove</button>
                                </section>
                            </section>
                        ))}
                    </section>
                    <section className="cart-summary">
                        <h2>Order Summary</h2>
                        <section className="summary-row">
                            <span>Subtotal</span>
                            <span>₹{totalPrice}</span>
                        </section>
                        <section className="summary-row">
                            <span>Shipping</span>
                            <span>Free</span>
                        </section>
                        <section className="summary-row summary-total">
                            <span>Total</span>
                            <span>₹{totalPrice}</span>
                        </section>
                        <button className="cart-btn checkout-btn" onClick={() => navigate("/CheckOut")} >Proceed to Checkout </button>
                        <button className="continue-btn" onClick={() => navigate("/")}>Continue Shopping </button>
                    </section>
                </section>
            )
            }
        </section >
    )
}
export default AddCart