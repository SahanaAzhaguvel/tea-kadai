import "./MenuCard.css";

const FALLBACK_IMAGE =
  "https://images.pexels.com/photos/2321839/pexels-photo-2321839.jpeg?auto=compress&w=400&h=300&dpr=1";
function MenuCard({item, onAddToCart}){
    return(
        <div className="menu-card">
            <img src={item.image || FALLBACK_IMAGE} alt={item.name} className="menu-card-img" />

            <div className="menu-card-body">
                <h3>{item.name}</h3>
                {item.description && <p className="menu-card-desc">{item.description}</p>}

                <div className="menu-card-footer">
                    <span className="menu-card-price">₹{item.price}</span>

                    <button
                    className="menu-card-btn"
                    onClick={()=> onAddToCart(item)}
                    disabled={!item.available}>
                        {item.available ? "Add to Cart" : "Unavailable"}
                    </button>
                </div>
            </div>

        </div>
    );
}

export default MenuCard;