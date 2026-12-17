import { useEffect, useState } from "react"
import Productcard from "../components/Productcard"
function Shop() {
    const [products, Setproducts] = useState([])
    const [newproduct, setnewproduct] = useState([])
    const [searchitem, Setsearchitem] = useState("")
    useEffect(() => {
        fetch("https://velora-e-commerce-website.onrender.com/products")
            .then(response => response.json())
            .then((data) => {
                Setproducts(data)
                setnewproduct(data)
            })
            .catch(error => console.log(error)
            )
    }, [])
    useEffect(() => {
        if (searchitem.trim() === "") {
            setnewproduct(products)
            return;
        }
        const newProducts = products.filter((item) => (
            item.title.toLowerCase().includes(searchitem.toLowerCase())))
        setnewproduct(newProducts)
    }, [searchitem])
    return (
        <section className="shop-section bg">
            <section className="shop-content">
                <h1 className="shop-heading">Shop our Collection</h1>
                <input type="text" id="input" placeholder={`Search Your Products`}
                    onChange={(e) => { Setsearchitem(e.target.value) }}></input>
            </section>
            <section className="row">
                {newproduct.map((item) => (
                    <section className="col-lg-3 col-md-4 col-sm-6 mb-4" key={item.id}>
                        <Productcard product={item} />
                    </section>
                ))}
            </section>
        </section>
    )
}
export default Shop
