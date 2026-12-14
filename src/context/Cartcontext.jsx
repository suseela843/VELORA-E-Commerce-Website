import { createContext, useContext, useState } from "react"

const Cartcontext = createContext()
export const CartProvider = ({ children }) => {
    const [cartproduct, setcartproduct] = useState(() =>
       JSON.parse(localStorage.getItem("cartproduct")) || [])
    const [wishlist, setwishlist] = useState(() =>
        JSON.parse(localStorage.getItem("wishlist")) || [])
    //add and remove product in cart
    const addtocart=(product)=>{
        const exists = cartproduct.find(
        (item) => item.id === product.id
    )

    if (!exists) {
        const updatecart = [...cartproduct, product]
        setcartproduct(updatecart)
        localStorage.setItem("cartproduct", JSON.stringify(updatecart))
    }
    else{
        const updatecart=[product]
        setcartproduct(updatecart)
        localStorage.setItem("cartproduct", JSON.stringify(updatecart))
    }
    }
    const removecart = (id) => {
    const updatecart = cartproduct.filter((item) => item.id !== id)
    setcartproduct(updatecart)
    localStorage.setItem("cartproduct", JSON.stringify(updatecart))
}
 const totalPrice = cartproduct.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );
//add and remove product in wishlist
const addtowhishlist = (product) => {
    const exists = wishlist.find(
        (item) => item.id === product.id
    )

    if (!exists) {
        const updatewishlist = [...wishlist, product]
        setwishlist(updatewishlist)
        localStorage.setItem("wishlist", JSON.stringify(updatewishlist))
    }
    else {
        const updatewishlist = wishlist.filter((item) => item.id !== product.id)
        setwishlist(updatewishlist)
        localStorage.setItem("wishlist", JSON.stringify(updatewishlist))
    }
}
const removewhishlist = (id) => {
    const updatewishlist = wishlist.filter((item) => item.id !== id)
    setwishlist(updatewishlist)
    localStorage.setItem("wishlist", JSON.stringify(updatewishlist))
}

return (
    <Cartcontext.Provider value={{ cartproduct, addtocart, addtowhishlist, removewhishlist, wishlist, removecart,totalPrice}}>
        {children}
    </Cartcontext.Provider>

)
}
export const usecart = () => useContext(Cartcontext)