import { FaTrash } from "react-icons/fa"
import { usecart } from "../context/Cartcontext"
import "./AddCart.css"
import { useNavigate } from "react-router-dom"
function Wishlist() {
    const { wishlist, removewhishlist } = usecart()
    const navigate=useNavigate()
    return (
        <section className=" display" >
            {wishlist.length === 0 ? (<section className="cart-empty">
                <h2>Empty</h2>
                <button className="cart-btn" onClick={() => navigate("/")}>Continue Shopping</button>
            </section>) : (
                wishlist.map((product) => (
                    <section className="col-lg-3 col-md-4 col-sm-6 mb-4">
                        <section className="card product-card position card-border cart-section ">
                            <img src={product.image} alt={product.title} className="card-img-top" />
                            <FaTrash onClick={() => { removewhishlist(product.id) }} className="like" />
                            <section className="card-body ">
                                <h5 className="product-name">{product.title}</h5>
                                <p>{product.category}</p>
                                <p>⭐{product.rating} </p>
                                <section className="price-details">
                                    <h6 className="price">${product.price}</h6 >
                                    <strike><h6 className="original-price">${product.originalPrice}</h6></strike>
                                    <h6 className="discount">Discount {product.discount}%</h6>
                                </section>

                            </section>
                        </section>
                    </section>

                ))
            )}
        </section >
    )
}
export default Wishlist