import { useLocation, useNavigate } from "react-router-dom";

function OrderSucess() {
  const location = useLocation();
  const navigate = useNavigate();
  const order =
    location.state?.order ||
    JSON.parse(localStorage.getItem("veloraOrder") || "null");
  return (
    <section className="container text-center my-5 order-success-page">
      <h2>Order Placed Successfully!</h2>
      <p className="mt-3">
        Thank you for shopping with VELORA.
      </p>
      {order && (
        <section className="card p-4 mx-auto mt-4" style={{ maxWidth: "400px" }}>
          <h5>{order.productName}</h5>
          <p>Size: {order.size}</p>
          <p>Color: {order.color}</p>
          <p>Quantity: {order.quantity}</p>
          <h5>Total: ₹{order.total}</h5>
        </section>
      )}
      <button className="btn btn-dark mt-4" onClick={() => navigate("/")}>
        Continue Shopping
      </button>
    </section>
  );
}

export default OrderSucess;