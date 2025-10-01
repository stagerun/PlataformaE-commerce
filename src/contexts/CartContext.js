import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { cartAPI } from '../services/api';
import { toast } from 'react-hot-toast';

const CartContext = createContext();

const initialState = {
  items: [],
  totals: {
    subtotal: 0,
    shipping: 0,
    discount: 0,
    total: 0,
    itemCount: 0
  },
  coupon: null,
  shipping: null,
  isLoading: false,
  error: null
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'CART_LOADING':
      return {
        ...state,
        isLoading: true,
        error: null
      };
    
    case 'CART_SUCCESS':
      return {
        ...state,
        items: action.payload.items || state.items,
        totals: action.payload.totals || state.totals,
        coupon: action.payload.coupon || state.coupon,
        shipping: action.payload.shipping || state.shipping,
        isLoading: false,
        error: null
      };
    
    case 'CART_ERROR':
      return {
        ...state,
        isLoading: false,
        error: action.payload
      };
    
    case 'ADD_ITEM':
      return {
        ...state,
        items: [...state.items, action.payload],
        isLoading: false
      };
    
    case 'UPDATE_ITEM':
      return {
        ...state,
        items: state.items.map(item =>
          item.product._id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
        isLoading: false
      };
    
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.product._id !== action.payload),
        isLoading: false
      };
    
    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        totals: {
          subtotal: 0,
          shipping: 0,
          discount: 0,
          total: 0,
          itemCount: 0
        },
        coupon: null,
        shipping: null,
        isLoading: false
      };
    
    case 'APPLY_COUPON':
      return {
        ...state,
        coupon: action.payload,
        isLoading: false
      };
    
    case 'REMOVE_COUPON':
      return {
        ...state,
        coupon: null,
        isLoading: false
      };
    
    case 'SET_SHIPPING':
      return {
        ...state,
        shipping: action.payload,
        isLoading: false
      };
    
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Carregar carrinho ao inicializar
  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      dispatch({ type: 'CART_LOADING' });
      const response = await cartAPI.getCart();
      dispatch({
        type: 'CART_SUCCESS',
        payload: response.data.cart
      });
    } catch (error) {
      console.error('Erro ao carregar carrinho:', error);
      dispatch({ type: 'CART_ERROR', payload: 'Erro ao carregar carrinho' });
    }
  };

  const addItem = async (productId, quantity = 1, variant = null) => {
    try {
      dispatch({ type: 'CART_LOADING' });
      const response = await cartAPI.addItem({ productId, quantity, variant });
      
      dispatch({
        type: 'CART_SUCCESS',
        payload: response.data.cart
      });
      
      toast.success('Produto adicionado ao carrinho!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao adicionar produto';
      dispatch({ type: 'CART_ERROR', payload: message });
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const updateItem = async (productId, quantity, variant = null) => {
    try {
      dispatch({ type: 'CART_LOADING' });
      const response = await cartAPI.updateItem({ productId, quantity, variant });
      
      dispatch({
        type: 'CART_SUCCESS',
        payload: response.data.cart
      });
      
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao atualizar produto';
      dispatch({ type: 'CART_ERROR', payload: message });
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const removeItem = async (productId, variant = null) => {
    try {
      dispatch({ type: 'CART_LOADING' });
      const response = await cartAPI.removeItem({ productId, variant });
      
      dispatch({
        type: 'CART_SUCCESS',
        payload: response.data.cart
      });
      
      toast.success('Produto removido do carrinho!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao remover produto';
      dispatch({ type: 'CART_ERROR', payload: message });
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const clearCart = async () => {
    try {
      dispatch({ type: 'CART_LOADING' });
      await cartAPI.clearCart();
      dispatch({ type: 'CLEAR_CART' });
      toast.success('Carrinho limpo!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao limpar carrinho';
      dispatch({ type: 'CART_ERROR', payload: message });
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const applyCoupon = async (code) => {
    try {
      dispatch({ type: 'CART_LOADING' });
      const response = await cartAPI.applyCoupon({ code });
      
      dispatch({
        type: 'APPLY_COUPON',
        payload: response.data.cart.coupon
      });
      
      toast.success('Cupom aplicado com sucesso!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao aplicar cupom';
      dispatch({ type: 'CART_ERROR', payload: message });
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const removeCoupon = async () => {
    try {
      dispatch({ type: 'CART_LOADING' });
      await cartAPI.removeCoupon();
      
      dispatch({ type: 'REMOVE_COUPON' });
      toast.success('Cupom removido!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao remover cupom';
      dispatch({ type: 'CART_ERROR', payload: message });
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const calculateShipping = async (zipCode, method = 'standard') => {
    try {
      dispatch({ type: 'CART_LOADING' });
      const response = await cartAPI.calculateShipping({ zipCode, method });
      
      dispatch({
        type: 'SET_SHIPPING',
        payload: response.data.shipping
      });
      
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao calcular frete';
      dispatch({ type: 'CART_ERROR', payload: message });
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const getItemCount = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const getItemTotal = (productId, variant = null) => {
    const item = state.items.find(item => 
      item.product._id === productId && 
      JSON.stringify(item.variant) === JSON.stringify(variant)
    );
    return item ? item.quantity : 0;
  };

  const isInCart = (productId, variant = null) => {
    return state.items.some(item => 
      item.product._id === productId && 
      JSON.stringify(item.variant) === JSON.stringify(variant)
    );
  };

  const value = {
    ...state,
    addItem,
    updateItem,
    removeItem,
    clearCart,
    applyCoupon,
    removeCoupon,
    calculateShipping,
    loadCart,
    getItemCount,
    getItemTotal,
    isInCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart deve ser usado dentro de um CartProvider');
  }
  return context;
}
