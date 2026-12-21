import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {useCart} from "../context/CartContext";
import {createOrder} from "../services/orderService";
import CartItem from "../components/CartItem";

import "../styles/Cart.css";


function Cart(){

    const {cartItems, totalAmount, clearCart} = useCart();
    const [orderType, setOrderType] = useState("dine-in");
    const [paymentMethod, setPaymentMethod] = useState("Cash");
    const [placing, setPlacing] = useState(false);
    const [error, setError] = useState("");
    const [placedOrder, setPlacedOrder] = useState(null);
    const navigate = useNavigate();

    const handlePay = async () => {
        setError("");
        setPlacing(true);

        try {
            const res = await createOrder({
                items: cartItems.map((i) => ({menuItem: i.menuItem, quantity: i.quantity})),
                orderType,
                paymentMethod,
            });
            setPlacedOrder(res.data.order);
            clearCart();
        }
        catch(err){
            setError(err.response?. data?. message || err.message || "Could not place order");
        }
        finally{
            setPlacing(false);
        }
    };

    if(placedOrder){
        return (
            <div classNae ="cart-page">
                <h1> Order Placed!</h1>
                <p>Your order total was ₹{placedOrder.totalAmount}. Status: {placedOrder.status}.</p>
                <button className ="cart-pay-btn" onClick={() => navigate("/menu")}>
                    Back to Menu
                </button>
            </div>
        );
    }

    if(cartItems.length === 0){
        return <p className="cart-empty">Your cart is empty. Go add some tea!🍵</p>
    }


    return(
        <div className ="cart-page">
            <h1> Your Cart </h1>

            <div className ="cart-list">
                {cartItems.map((item) => (
                    <CartItem key = {item.menuItem} item ={item} />
                ))}
            </div>

            <div className = "cart-options">
                <label>
                    Order type
                    <select value ={orderType} onChange={(e) => setOrderType(e.target.value)}>
                        <option value="dine-in">Dine-in</option>
                        <option value="takeaway">Takeaway</option>
                    </select>
                </label>

                <label>
                    Payment method
                    <select value ={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                        <option value="Cash">Cash</option>
                        <option value="UPI">UPI</option>
                    </select>
                </label>
            </div>

            <div className="cart-total">
                <span>Total</span>
                <span>{totalAmount}</span>
            </div>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <button className="cart-pay-btn" onClick={handlePay} disabled={placing}>
            {placing ? "Placing order..." : "Place Order"}
            </button>

           
        </div>
    );
}

export default Cart;