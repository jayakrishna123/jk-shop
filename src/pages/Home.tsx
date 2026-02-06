import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, TrendingUp, ShieldCheck } from 'lucide-react';
import './Home.css';

const Home: FC = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <span className="hero-subtitle">Premium Collection 2026</span>
                    <h1 className="hero-title">Elevate Your Style <br /> With JK Shop</h1>
                    <p className="hero-description">
                        Discover the finest selection of premium apparel and footwear.
                        Crafted for those who appreciate quality and elegance.
                    </p>
                    <div className="hero-actions">
                        <Link to="/products" className="btn-primary hero-btn">
                            Shop Now <ArrowRight size={20} />
                        </Link>
                        <Link to="/about" className="btn-secondary hero-btn-outline">
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container features-grid">
                    <div className="feature-item">
                        <div className="feature-icon">
                            <ShoppingBag size={28} />
                        </div>
                        <h3>Premium Selection</h3>
                        <p>Curated items from top luxury brands worldwide.</p>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon">
                            <ShieldCheck size={28} />
                        </div>
                        <h3>Secure Payment</h3>
                        <p>100% secure checkout with Stripe integration.</p>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon">
                            <TrendingUp size={28} />
                        </div>
                        <h3>Latest Trends</h3>
                        <p>Always stay ahead with our seasonal collections.</p>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="categories-section container">
                <h2 className="section-title">Shop by Category</h2>
                <div className="categories-grid">
                    <Link to="/products" className="category-card" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&q=80&w=600)' }}>
                        <div className="category-overlay">
                            <h3>Shirts</h3>
                            <span>Explore collection <ArrowRight size={16} /></span>
                        </div>
                    </Link>
                    <Link to="/products" className="category-card" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600)' }}>
                        <div className="category-overlay">
                            <h3>Footwear</h3>
                            <span>Explore collection <ArrowRight size={16} /></span>
                        </div>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
