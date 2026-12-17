import { useState, useEffect } from "react"
import Productcard from "../components/Productcard"

function Searchbar() {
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
        <>
         <section className="bg search">
            <input type="text" className="search-bar" id="input" placeholder={`Search Your Products`}
                onChange={(e) => { Setsearchitem(e.target.value) }}></input>
            <section className="row">
                {newproduct.map((item) => (
                    <section className="col-lg-3 col-md-4 col-sm-6 mb-4" key={item.id}>
                        <Productcard product={item} />
                    </section>
                ))}
            </section>
            </section>
        </>
    )
}
export default Searchbar