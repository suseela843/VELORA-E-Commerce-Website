import { BrowserRouter, Route, Routes, NavLink, Link } from "react-router-dom"
import Home from '../Pages/Home'
import Category from '../Pages/Category.jsx'
import Productdetails from "../Pages/Productdetails"
import AddCart from "../Pages/AddCart"
import Login from "../Pages/Login"
import "./Navbar.css"
import Searchbar from "../Pages/Searchbar"
import Contact from "../Pages/Contact"
import Wishlist from "../Pages/Wishlist"
import { FaSearch, FaRegHeart, FaRegUser, FaShoppingBag, FaBars } from "react-icons/fa"
import { CartProvider } from "../context/Cartcontext"
import { useState } from "react"
import CategoryDetails from "../Pages/CategoryDetails.jsx"
import CheckOut from "../Pages/CheckOut.jsx"
import OrderSucess from "../Pages/OrderSucess.jsx"
import MyOrders from "../Pages/MyOrders.jsx"
import Profile from "../Pages/Profile.jsx"
function Navbar() {
    const [menuopen, setmenuopen] = useState(false)
    const toggle = () => {
        setmenuopen(!menuopen)
    }
    const close = () => {
        setmenuopen(false)
    }
    return (
        <>
            <BrowserRouter>
                <nav>
                    <section className="nav-container">
                        <Link to="/" className="logo">VELORA</Link>
                        <FaBars className="menu-icon" onClick={toggle} />
                        <section className={`nav-links ${menuopen ? "active" : ""}`}>
                            
                                <Link to="/" className="links">Home</Link>
                                <Link to="/Category" className=" links">Category</Link>
                                <Link to="/Contact" className="links">Contact</Link>
                           
                        </section>
                        <section className="nav-ico">
                            <Link to="/Search" className="icons"><FaSearch /></Link>
                            <Link to="/Login" className="icons"><FaRegUser /></Link>
                            <Link to="/Wishlist" className="icons"><FaRegHeart /></Link>
                            <Link to="/AddCart" className="icons"><FaShoppingBag></FaShoppingBag></Link>
                        </section>
                    </section>
                </nav>
                <CartProvider>
                    <Routes>
                        <Route path="/" element={<Home></Home>}></Route>
                        <Route path="/Category" element={<Category></Category>}></Route>
                        <Route path="/Login" element={<Login></Login>}></Route>
                        {/* <Route path="/Cart" element={<AddCart></AddCart>}></Route> */}
                        <Route path="/Contact" element={<Contact></Contact>}></Route>
                        <Route path="/AddCart" element={<AddCart></AddCart>}></Route>
                        <Route path="/Search" element={<Searchbar></Searchbar>}></Route>
                        <Route path="/Wishlist" element={<Wishlist></Wishlist>}></Route>
                        <Route path="/product/:id" element={<Productdetails />} />
                        <Route path="/shop/:category" element={<CategoryDetails />}></Route>
                        <Route path="/Checkout" element={<CheckOut />}></Route>
                        <Route path="OrderSuccess" element={<OrderSucess />}></Route>
                        <Route path="Profile" element={<Profile />}></Route>
                        <Route path="MyOrders" element={<MyOrders />}></Route>
                    </Routes>
                </CartProvider>
            </BrowserRouter >
        </>
    )
}
export default Navbar