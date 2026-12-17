import React, { useEffect, useState } from "react";
import { usecart } from "../context/Cartcontext"
import { useNavigate, useParams } from "react-router-dom";
import "./Productdetails.css";
import { FaHeart, FaRegHeart } from "react-icons/fa";

function Productdetails() {
    const navigate = useNavigate()
    const islogged = JSON.parse(localStorage.getItem("login"))
    const { addtocart, addtowhishlist } = usecart()
    const { id } = useParams();
    const [cart, setcart] = useState(false)
    const [showmsg, setmsg] = useState(false)
    const [product, setProduct] = useState(null);
    const [liked, setliked] = useState(
        () => JSON.parse(
            localStorage.getItem(`liked`) || "false"
        ))
    const [size, setSize] = useState("M");
    const [color, setColor] = useState("Brown");
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState("");

    useEffect(() => {
        fetch(`https://velora-e-commerce-website.onrender.com/products/${id}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data);
                setSelectedImage(data.thumbnail);
            })
            .catch(err => console.log(err));
    }, [id]);

    if (!product) {
        return <h4 className="text-center mt-5">Loading...</h4>;
    }
    const handleproduct = () => {
        if (!islogged) {
            navigate("/Login")
        }
        addtocart({
            ...product, quantity, size, color
        });
        setmsg(true)
        setTimeout(() => {
            setmsg(false)
        }, 1000);
        if (!cart) {
            setcart(true)
        }
        else {
            setcart(false)
        }
    }
    function likeproduct() {
        if (!islogged) {
            navigate("/Login")
        }
        addtowhishlist(product)
        const newliked = !liked
        setliked(newliked)
        localStorage.setItem(`liked-${product.id}`, JSON.stringify(newliked))
    }
    // Buy Now function
    const handleBuyNow = () => {
        if (!size) {
            alert("Please select a size");
            return;
        }

        if (!color) {
            alert("Please select a color");
            return;
        }
       
        const buyNowProduct = {
            ...product,
            size: size,
            color: color,
            quantity: Number(quantity),
        };

        // Save selected product temporarily
        localStorage.setItem(
            "veloraBuyNow",
            JSON.stringify(buyNowProduct)
        );

        // Directly go to Checkout
        navigate("/checkout", {
            state: {
                buyNow: true,
                product: buyNowProduct,
            },
        });
    };

    return (
        <section className="details-page container py-5">
            <section className="row g-5">
                <section className="col-md-6">
                    <section className="main-image">
                        <img src={product.image} alt={product.title} className="img-fluid" />
                    </section>
                    <section className="d-flex gap-3 mt-3">
                        <img src={product.image} className="small-image" onClick={() => setSelectedImage(product.image)} alt="Product" />
                    </section>
                </section>
                <section className="col-md-6 product-info">
                    <p className="product-category">
                        {product.category}
                    </p>
                    <h2>{product.title}</h2>
                    <section className="rating mb-3">
                        ⭐{product.rating || "New Arrival"}
                    </section>
                    <h3 className="product-price">
                        ₹{product.price}
                    </h3>
                    <p className="text-muted">
                        Inclusive of all taxes
                    </p>
                    <hr />
                    <h5>Product Description</h5>
                    <p>{product.description}</p>
                    <hr />
                    <h5>Select Size</h5>
                    <section className="d-flex gap-2 my-3">
                        {product.sizes?.map(item => (
                            <button key={item} className={`size-btn ${size === item ? "active" : ""}`} onClick={() => setSize(item)}> {item} </button>
                        ))}
                    </section>
                    <h5>Quantity</h5>
                    <section className="quantity-box my-3">
                        <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>- </button>
                        <span>{quantity}</span>
                        <button onClick={() => setQuantity(q => q + 1)}> +</button>
                    </section>
                    <section className="d-flex flex-wrap gap-3 mt-4">
                        <button className="add-cart-btn" onClick={handleproduct}> Add To Cart </button>
                        <button className="buy-now-btn" onClick={handleBuyNow} >Buy Now</button>
                    </section>
                    <h6 className="cart-msg">{showmsg && "Product Added in Bag"}</h6>
                    <button className="wishlist-btn mt-3" onClick={() => likeproduct(product)}> {liked ? <FaHeart /> : <FaRegHeart />} Add to Wishlist</button>
                    <hr className="mt-4" />
                    <p>🚚 Free Shipping</p>
                    <p>↩ Easy Returns</p>
                    <p>🔒 Secure Shopping</p>
                </section>
            </section>
        </section>
    );
}

export default Productdetails;