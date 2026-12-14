import { usecart } from "../context/Cartcontext"
import { FaHeart, FaRegHeart } from "react-icons/fa"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
function Productcard({ product }) {
    const navigate = useNavigate()
    const { addtowhishlist } = usecart()
    const [liked, setliked] = useState(
        () => JSON.parse(
            localStorage.getItem(`liked-${product.id}`) || "false"
        ))
    function likeproduct() {
        addtowhishlist(product)
        const newliked = !liked
        setliked(newliked)
        localStorage.setItem(`liked-${product.id}`, JSON.stringify(newliked))
    }
   
    return (
        <>
            <section className="card product-card position card-border " >
                 <img src={product.image} alt={product.title} /> 
                <p className="like" onClick={() => likeproduct(product)}>{liked ? <FaHeart /> : <FaRegHeart />}</p>
                <section className="card-body " onClick={() =>
                    navigate(`/product/${product.id}`)
                }>
                    <h5 className="product-name">{product.title}</h5>
                    <p>{product.category}</p>
                    <p>⭐{product.rating} </p>
                    <section className="price-details">
                        <h6 className="price">${product.price}</h6 >
                        <strike><h6 className="original-price">${product.originalPrice}</h6></strike>
                        <h6 className="discount">{product.discount}% off</h6>
                    </section>
                </section>
            </section>
        </>
    )
}
export default Productcard