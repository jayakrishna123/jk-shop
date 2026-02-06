import { useState, type FC, type FormEvent } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { clearCart } from '../store/cartSlice';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../utils/formatCurrency';
import './Checkout.css';

// Replace with your actual publishable key
const stripePromise = loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx');

const CheckoutForm: FC = () => {
    const stripe = useStripe();
    const elements = useElements();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [error, setError] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setProcessing(true);

        const cardElement = elements.getElement(CardElement);

        if (cardElement) {
            // Simulation of payment processing for demo purposes
            const { error, paymentMethod } = await stripe.createPaymentMethod({
                type: 'card',
                card: cardElement,
            });

            if (error) {
                setError(error.message || 'Payment failed');
                setProcessing(false);
            } else {
                console.log('PaymentMethod:', paymentMethod);
                // Here you would typically send the paymentMethod.id to your server
                setTimeout(() => {
                    alert('Payment Successful! (Demo Mode)');
                    dispatch(clearCart());
                    navigate('/');
                }, 1000);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-group">
                <label>Card Details</label>
                <div className="card-element-container">
                    <CardElement options={{
                        style: {
                            base: {
                                fontSize: '16px',
                                color: '#424770',
                                '::placeholder': {
                                    color: '#aab7c4',
                                },
                            },
                            invalid: {
                                color: '#9e2146',
                            },
                        },
                    }} />
                </div>
            </div>
            {error && <div className="error-message">{error}</div>}
            <button type="submit" disabled={!stripe || processing} className="btn-primary pay-btn">
                {processing ? 'Processing...' : 'Pay Now'}
            </button>
        </form>
    );
};

const Checkout: FC = () => {
    const { total } = useSelector((state: RootState) => state.cart);

    return (
        <div className="container checkout-page">
            <div className="checkout-header">
                <h1>Secure Checkout</h1>
                <p>Total to Pay: <strong>{formatCurrency(total)}</strong></p>
            </div>

            <div className="payment-container">
                <Elements stripe={stripePromise}>
                    <CheckoutForm />
                </Elements>
            </div>
        </div>
    );
};

export default Checkout;
