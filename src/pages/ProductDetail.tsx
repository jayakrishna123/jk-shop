import { useEffect, useState, type FC } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { products, type Product } from '../data/mockProducts';
import { ShoppingCart, ArrowLeft, Star } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import './ProductDetail.css';

const ProductDetail: FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [product, setProduct] = useState<Product | null>(null);

    useEffect(() => {
        const found = products.find(p => p.id === id);
        if (found) {
            setProduct(found);
        }
    }, [id]);

    if (!product) {
        return <div className="container">Loading...</div>;
    }

    const handleAddToCart = () => {
        dispatch(addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        }));
    };

    return (
        <div className="container product-detail-page">
            <button onClick={() => navigate(-1)} className="back-btn">
                <ArrowLeft size={20} /> Back to Products
            </button>

            <div className="product-detail-grid">
                <div className="product-detail-image">
                    <img src={product.image} alt={product.name} />
                </div>

                <div className="product-detail-info">
                    <span className="detail-category">{product.category}</span>
                    <h1 className="detail-title">{product.name}</h1>
                    <div className="detail-rating">
                        <Star size={16} fill="currentColor" className="text-yellow-400" />
                        <span>{product.rating} / 5.0</span>
                    </div>
                    <p className="detail-price">{formatCurrency(product.price)}</p>
                    <p className="detail-description">{product.description}</p>

                    <div className="detail-actions">
                        <button onClick={handleAddToCart} className="btn-primary add-cart-large">
                            <ShoppingCart size={20} />
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
