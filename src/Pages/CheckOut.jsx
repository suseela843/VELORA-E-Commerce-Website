
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();

  const savedProduct = localStorage.getItem("veloraBuyNow");

  const product =
    location.state?.product ||
    (savedProduct ? JSON.parse(savedProduct) : null);

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  if (!product) {
    return (
      <div className="container text-center my-5">
        <h3>No product selected</h3>

        <button
          className="btn btn-dark mt-3"
          onClick={() => navigate("/shop")}
        >
          Go to Shop
        </button>
      </div>
    );
  }

  const totalPrice =
    Number(product.price) * Number(product.quantity);

  const handlePlaceOrder = () => {
    if (!address.trim()) {
      alert("Please enter your address");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert("Enter a valid 10 digit phone number");
      return;
    }

    const order = {
      orderId: "VLR-" + Date.now(),
      productId: product.id,
      productName: product.title,
      image: product.image,
      price: Number(product.price),
      size: product.selectedSize,
      color: product.selectedColor,
      quantity: Number(product.quantity),
      total: totalPrice,
      address: address.trim(),
      phone: phone,
      orderDate: new Date().toLocaleDateString(),
      status: "Order Placed",
    };

    // Get previous orders safely
    let savedOrders = [];

    try {
      const data = JSON.parse(
        localStorage.getItem("veloraOrders") || "[]"
      );

      if (Array.isArray(data)) {
        savedOrders = data;
      }
    } catch (error) {
      savedOrders = [];
    }

    // Add new order
    const updatedOrders = [order, ...savedOrders];

    // Save all orders
    localStorage.setItem(
      "veloraOrders",
      JSON.stringify(updatedOrders)
    );
    

    // Remove temporary Buy Now product
    localStorage.removeItem("veloraBuyNow");

    // Go to Order Success page
    navigate("/OrderSuccess", {
      state: { order },
    });
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4">Checkout</h2>

      <div className="row g-4">

        {/* Order Summary */}
        <div className="col-md-6">
          <div className="card p-3">
            <h4>Order Summary</h4>

            <img
              src={product.image}
              alt={product.title}
              className="img-fluid rounded my-3"
              style={{
                height: "250px",
                objectFit: "contain",
              }}
            />

            <h5>{product.title}</h5>

            <p>Price: ₹{product.price}</p>

            <p>Size: {product.selectedSize}</p>

            <p>Color: {product.selectedColor}</p>

            <p>Quantity: {product.quantity}</p>

            <hr />

            <h5>Total: ₹{totalPrice}</h5>
          </div>
        </div>

        {/* Delivery Details */}
        <div className="col-md-6">
          <div className="card p-3">
            <h4>Delivery Details</h4>

            <label className="form-label mt-3">
              Phone Number
            </label>

            <input
              type="tel"
              className="form-control"
              value={phone}
              maxLength="10"
              onChange={(e) =>
                setPhone(e.target.value.replace(/\D/g, ""))
              }
              placeholder="Enter 10 digit phone number"
            />

            <label className="form-label mt-3">
              Delivery Address
            </label>

            <textarea
              className="form-control"
              rows="4"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your full address"
            />

            <h5 className="mt-4">
              Payment: Demo Payment
            </h5>

            <button
              className="btn btn-dark w-100 mt-3"
              onClick={handlePlaceOrder}
            >
              Place Order
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Checkout;
