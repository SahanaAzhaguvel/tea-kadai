import {useCart} from "../context/CartContext";
import "./CartItem.css";

export default function CartItem({item}){
    const {updateQuantity, removeFromCart} = useCart();

    return (
        <div className ="cart-item">
            <div>
                <p className ="cart-item-name">{item.name}</p>
                <p className ="cart-item-unit">{item.price}</p>
            </div>

        <div className="cart-item-controls">
        <button onClick={() => updateQuantity(item.menuItem, item.quantity - 1)}>−</button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.menuItem, item.quantity + 1)}>+</button>
        <span className="cart-item-subtotal">₹{item.price * item.quantity}</span>

        <button className="cart-item-remove" onClick={() => removeFromCart(item.menuItem)}>
          ✕
        </button>
      </div>
    </div>



    );
}
