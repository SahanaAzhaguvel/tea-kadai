import {Link, useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";
import {useCart} from "../context/CartContext";
import "./Navbar.css";


function Navbar(){
    const { isAuthenticated, user, logout } = useAuth();
    const { totalItemCount } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    }
    return (
        <nav className="navbar">
            <span className="navbar-logo">🍵 Tea Kadai</span>

            <div className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/menu">Menu</Link>
                <Link to="/cart">Cart</Link>
                <Link to="/about">About Us</Link>
                <Link to="/reviews">Review</Link>
                <Link to="/contact">Contact</Link>
            </div>

            <div>
                <span>🛒 {totalItemCount}</span>

                {isAuthenticated ? (
                    <span style={{ marginLeft: "12px" }}>
                        Hi, {user.name}{" "}
                        <button onClick={handleLogout}>Logout</button>
                    </span>
                ) : (
                    <Link to="/login" style={{ marginLeft: "12px" }}>Login</Link>
                )}
            </div>
        </nav>
    );


}

export default Navbar;