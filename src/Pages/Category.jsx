import React, { useState,useEffect } from "react";
import CategoryCard from "../components/CategoryCard";
import "./Category.css";

function Category() {
 const [products, Setproducts] = useState([])
  useEffect(() => {
        fetch("https://velora-e-commerce-website.onrender.com/ categories")
            .then(response => response.json())
            .then((data) => {
                Setproducts(data)
            })
            .catch(error => console.log(error)
            )
    }, [])
  return (
    <div className="category-page">

      {/* Heading */}
      <section className="category-heading text-center">
        <span>EXPLORE VELORA</span>

        <h1>Find Your Style</h1>

        <p>
          Discover collections designed to make
          every moment special.
        </p>
      </section>

      {/* Category Grid */}
      <section className="container category-section">

        <div className="row">

          {products.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}

        </div>

      </section>

      {/* Bottom Banner */}
      <section className="category-bottom text-center">
        <h2>Style That Speaks You</h2>

        <p>
          Explore your favourite collection
          with VELORA.
        </p>
      </section>

    </div>
  );
}

export default Category;
