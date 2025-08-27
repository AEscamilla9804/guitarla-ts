import { useState, useEffect, useMemo } from "react";
import { db } from "../data/db";
import type { CartItem, GuitarData } from "../types";

const useCart = () => {
    const initialCart = () : CartItem[] => {
        const localStorageCart = localStorage.getItem('cart');
        return localStorageCart ? JSON.parse(localStorageCart) : []
    }

    const [products] = useState(db);
    const [cart, setCart] = useState(initialCart);

    const MAX_ITEMS = 5;
    const MIN_ITEMS = 1;

    function addToCart(item : GuitarData) {
        console.log('Adding to cart');
        // Verify if element exists
        const itemExists = cart.findIndex(guitar => guitar.id === item.id);
        
        // If exists update quantity
        if (itemExists > -1) {
            if (cart[itemExists].quantity >= MAX_ITEMS) return;

            const updatedCart = [...cart];
            updatedCart[itemExists].quantity++;
            setCart(updatedCart);
            return;
        }

        // Add to cart
        const newItem : CartItem = {...item, quantity: 1}
        setCart([...cart, newItem]);
    }

    function removeItem(id : GuitarData['id']) {
        setCart(prevCart => prevCart.filter(item => item.id !== id));
    }

    function increaseAmount(id : GuitarData['id']) {
        const updatedCart = cart.map(item => {
        if (item.id === id && item.quantity < MAX_ITEMS) {
            return {
            ...item,
            quantity: item.quantity + 1
            }
        }
        return item;
        });

        setCart(updatedCart);
    }

    function decreaseAmount(id : GuitarData['id']) {
        const updatedCart = cart.map(item => {
        if (item.id === id && item.quantity > MIN_ITEMS) {
            return {
            ...item,
            quantity: item.quantity - 1
            }
        }
        return item;
        })

        setCart(updatedCart);
    }

    function emptyCart() {
        setCart([]);
    }

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart])

    // Derivate state and useMemo
    const isEmpty = useMemo( () => cart.length === 0, [cart] );
    const cartTotal = useMemo( () => cart.reduce(( total, item ) => total + (item.quantity * item.price), 0), [cart] );

    return {
        products,
        cart,
        addToCart,
        removeItem,
        increaseAmount,
        decreaseAmount,
        emptyCart,
        isEmpty,
        cartTotal
    }
}

export default useCart;