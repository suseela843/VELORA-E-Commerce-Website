import React from "react";
import { Link, useNavigate } from "react-router-dom";

function CategoryCard({ category }) {
    const navigate=useNavigate()
    return (
        <section className="col-lg-4 col-md-6 col-6 mb-4">
            <section className="category-card">
                <section className="category-image">
                    <img src={category.image} alt={category.name} />
                    <section className="category-overlay">
                        <h4>{category.name}</h4>
                        <button className="category-btn" onClick={()=>navigate(`/shop/${category.slug}`)} >Explore Collection</button>
                    </section>
                </section>
            </section>
        </section>
    );
}

export default CategoryCard;