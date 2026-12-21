import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext(null);

export function CartProvider({children}){
    const [cartItems, setCartItems] = useState(() => {
        const saved = localStorage.getItem("cart");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems));
    }, [cartItems]);


    const addToCart = (menuItem) => {
        setCartItems((prev) => {
            const existing = prev.find((i) => i.menuItem === menuItem._id);
            if(existing){
                return prev.map((i) => 
                    i.menuItem === menuItem._id ? {...i, quantity: i.quantity + 1} : i
                );
            }

            return [...prev, 
                {
                    menuItem : menuItem._id,
                    name: menuItem.name,
                    price: menuItem.price,
                    quantity: 1,

                },
            ];
        });
    };

    const removeFromCart = (menuItemId) => {
        setCartItems((prev) => prev.filter((i) => i.menuItem !== menuItemId));
    };

    const updateQuantity = (menuItemId, quantity) => {
        if(quantity < 1) return;
        setCartItems((prev) => 
            prev.map((i) => (i.menuItem === menuItemId ? {...i, quantity } : i))
        );
    };

    const clearCart = () => setCartItems([]);

    const totalAmount = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const totalItemCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalAmount,
        totalItemCount,
    };


    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;

}

export function useCart() {
    return useContext(CartContext);
}