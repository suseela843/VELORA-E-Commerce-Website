
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Myorder.css";

function MyOrders() {
  const navigate = useNavigate();
  const [orders, setorders] = useState([])
  useEffect(() => {
    const order = JSON.parse(localStorage.getItem("veloraOrders"))
    setorders(order)
  },[])

  const [selectedOrder, setSelectedOrder] =
    useState(null);

  const isLoggedIn = localStorage.getItem("login");

  if (!isLoggedIn) {
    return (
      <div className="orders-login">
        <h2>Please Login</h2>
        <button onClick={() => navigate("/Login")}>
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="orders-container">

      <div className="orders-heading">
        <h2>My Orders</h2>
        <p>Track and manage your orders</p>
      </div>

      {orders.length === 0 ? (
        <div className="orders-empty">

          <i className="bi bi-bag"></i>

          <h3>No orders yet</h3>

          <p>
            You haven't placed any orders yet.
          </p>

          <button
            onClick={() => navigate("/")}
            className="orders-shop-btn"
          >
            Continue Shopping
          </button>

        </div>
      ) : (
        <div className="orders-list">

          {orders.map((order, index) => (
            <div
              className="order-card"
              key={order.productId || index}
            >

              <div className="order-top">
                <div>
                  <img src={order.image} alt="" width="200px" height="200px" />
                </div>
                <div>
                  <span>Order ID</span>
                  <strong>
                    {order.productId}
                  </strong>
                </div>

                <div>
                  <span>Order Date</span>
                  <strong>
                    {order.orderDate}
                  </strong>
                </div>

                <div>
                  <span>Total</span>
                  <strong>
                    ₹{order.total}
                  </strong>
                </div>

              </div>

              <div className="order-status">
                <span>Status</span>

                <strong>
                  {order.status || "Order Placed"}
                </strong>
              </div>

              <div className="order-products">

                {order.items?.map((product, i) => (
                  <div
                    className="order-product"
                    key={product.id || i}
                  >

                    <img
                      src={product.image}
                      alt={product.productName}
                    />

                    <div className="order-product-info">

                      <h4>{product.productName}</h4>

                      <p>
                        Size: {product.size || "N/A"}
                      </p>

                      <p>
                        Color: {product.color || "N/A"}
                      </p>

                      <p>
                        Quantity: {product.quantity}
                      </p>

                      <strong>
                        ₹{product.price}
                      </strong>

                    </div>

                  </div>
                ))}

              </div>

              <button
                className="order-details-btn"
                onClick={() =>
                  setSelectedOrder(
                    selectedOrder === order.productId
                      ? null
                      : order.productId
                  )
                }
              >
                {selectedOrder === order.productId
                  ? "Hide Details"
                  : "View Order Details"}
              </button>

              {selectedOrder === order.productId && (
                <div className="order-extra-details">

                  <p>
                    Order ID: {order.productId}
                  </p>

                  <p>
                    Order Date: {order.orderDate}
                  </p>

                  <p>
                    Payment: {order.paymentMethod || "Demo Payment"}
                  </p>

                  <p>
                    Status: {order.status || "Order Placed"}
                  </p>

                </div>
              )}

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default MyOrders;