import axios from "axios";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const total = localStorage.getItem("total");

  const placeOrder = () => {
    const order = {
      userId: user.id,
      totalAmount: total
    };

    axios.post("http://localhost:8080/api/orders/place", order)
      .then(() => {
        alert("Order Placed Successfully (COD)");
        localStorage.removeItem("total");
        navigate("/ordersuccess");
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>
      <p>Total Amount: ₹ {total}</p>
      <p>Payment Method: Cash on Delivery</p>

      <button onClick={placeOrder}>Confirm Order</button>
    </div>
  );
}

export default Checkout;
