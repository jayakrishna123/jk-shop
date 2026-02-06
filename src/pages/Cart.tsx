import type { FC } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import type { RootState } from '../store/store';
import { removeFromCart, updateQuantity } from '../store/cartSlice';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import './Cart.css';

const Cart: FC = () => {
    const { items, total } = useSelector((state: RootState) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleUpdateQty = (id: string, currentQty: number, delta: number) => {
        const newQty = currentQty + delta;
        if (newQty < 1) return;
        dispatch(updateQuantity({ id, quantity: newQty }));
    };

    const handleRemove = (id: string) => {
        dispatch(removeFromCart(id));
    };

    if (items.length === 0) {
        return (
            <div className="container cart-empty">
                <h2>Your Cart is Empty</h2>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <Link to="/products" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container cart-page">
            <h1>Shopping Cart</h1>

            <div className="cart-grid">
                <div className="cart-items">
                    {items.map((item) => (
                        <div key={item.id} className="cart-item">
                            <div className="cart-item-image">
                                <img src={item.image} alt={item.name} />
                            </div>
                            <div className="cart-item-info">
                                <h3>{item.name}</h3>
                                <p className="item-price">{formatCurrency(item.price)}</p>
                            </div>
                            <div className="cart-item-controls">
                                <div className="qty-controls">
                                    <button onClick={() => handleUpdateQty(item.id, item.quantity, -1)}>
                                        <Minus size={16} />
                                    </button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => handleUpdateQty(item.id, item.quantity, 1)}>
                                        <Plus size={16} />
                                    </button>
                                </div>
                                <button onClick={() => handleRemove(item.id)} className="remove-btn">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <h2>Order Summary</h2>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>{formatCurrency(total)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="summary-divider"></div>
                    <div className="summary-row total">
                        <span>Total</span>
                        <span>{formatCurrency(total)}</span>
                    </div>
                    <button onClick={() => navigate('/checkout')} className="btn-primary checkout-btn">
                        Proceed to Checkout <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
