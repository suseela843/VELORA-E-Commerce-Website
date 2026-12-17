
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Productcard from "../components/Productcard";
import "./CategoryDetails.css"
import {  FaArrowLeft } from "react-icons/fa";
function CategoryDetails() {
    const navigate=useNavigate()
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { category } = useParams()
    useEffect(() => {
        fetch("https://velora-e-commerce-website.onrender.com/products")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }
                return response.json();
            }).then((data) => {
                setProducts(data)
            })
            .catch((error) => {
                console.error("Product loading error:", error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);
    const filteredProducts = products.filter((item) => (
        item.category === category
    ))

    if (loading) {
        return (
            <div className="shop-message">
                Loading products...
            </div>
        );
    }
    return (
        <section className="shop-page">
            <section className="container">
                <section className="shop-heading">
                    <FaArrowLeft className="left-arrow" onClick={()=>navigate("/Category")}/>
                    <h1>Shop Our Collection</h1>
                    <p>
                        Discover your favourite styles at VELORA
                    </p>
                </section>
                <section className="row ">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => (
                            <section className="col-lg-3 col-md-4 col-sm-6 mb-4" key={product.id}>
                                <Productcard product={product} />
                            </section>
                        ))
                    ) : (
                        <section className="shop-message">
                            <h3>Products not found</h3>
                            <p>
                                No products available in this category.
                            </p>
                        </section>
                    )}
                </section>
            </section>
        </section>
    );
}

export default CategoryDetails;
