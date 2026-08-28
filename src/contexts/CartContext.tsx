import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface CartItem {
    id: string;
    name: string;
    price: string;
    numericPrice: number;
    image: string;
    quantity: number;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (product: any) => void;
    increaseQuantity: (productId: string) => void;
    decreaseQuantity: (productId: string) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    // Inicializa el carrito leyendo de localStorage para no perder los datos al recargar
    const [cart, setCart] = useState<CartItem[]>(() => {
        try {
            const savedCart = localStorage.getItem("cart");
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error("Error al leer el carrito de localStorage:", error);
            return [];
        }
    });

    // Guarda automáticamente en localStorage cada vez que el carrito cambie
    useEffect(() => {
        try {
            localStorage.setItem("cart", JSON.stringify(cart));
        } catch (error) {
            console.error("Error al guardar el carrito en localStorage:", error);
        }
    }, [cart]);

    const parsePrice = (priceStr: string) => {
        return Number(priceStr.replace(/[^0-9]/g, ""));  
    };

    const addToCart = (product: any) => {
        setCart((prevCart) => {
            const existingIndex = prevCart.findIndex((item) => item.id === product.id);
            const qtyToAdd = product.quantity ? Number(product.quantity) : 1;

            if (existingIndex > -1) {
                const updated = [...prevCart];
                updated[existingIndex].quantity += qtyToAdd;
                return updated;
            }
            return [
                ...prevCart,
                {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    numericPrice: parsePrice(product.price),
                    image: product.image,
                    quantity: qtyToAdd,
                }
            ];
        });
    };

    const increaseQuantity = (productId: string) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const decreaseQuantity = (productId: string) => {
        setCart((prevCart) =>
            prevCart
                .map((item) =>
                    item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const removeFromCart = (productId: string) => {
        setCart((prev) => prev.filter((item) => item.id !== productId));
    };

    const clearCart = () => setCart([]);

    const totalPrice = cart.reduce((acc, item) => acc + item.numericPrice * item.quantity, 0); 

    return (
        <CartContext.Provider value={{ cart, addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart, totalPrice }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart tiene que estar dentro del CartProvider");
    }
    return context;
};