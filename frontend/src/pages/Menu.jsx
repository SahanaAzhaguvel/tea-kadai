import {useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { getMenuItems } from "../services/menuService";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import MenuCard from "../components/MenuCard";
import "../styles/Menu.css";


function Menu(){
    const [items, setItems] = useState([]);
    const[loading, setLoading] = useState(true);
    const[error, setError] = useState("");


    const {isAuthenticated} = useAuth();
    const {addToCart} = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchMenu = async () => {
            try{
                const res = await getMenuItems();
                setItems(res.data);
            }
            catch(error){
                setError("Could not load menu. Is the backend running?");
            }
            finally{
                setLoading(false);
            }
        };

        fetchMenu();
    }, []);

    const handleAddToCart = (item) => {
        if(!isAuthenticated){
            navigate("/login");
            return;
        }
        addToCart(item);
    };

    if(loading) return <p>Loading Menu...</p>;
    if(error) return <p>{error}</p>;



    return(
        <div className="menu-page">
            <h1>Our Menu</h1>
            <div className="menu-grid">
                {items.map((item) => (
          <MenuCard key={item._id} item={item} onAddToCart={handleAddToCart} />
        ))}
            </div>  
        </div>
    );
}

export default Menu;