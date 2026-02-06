import type { FC } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X } from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import Logo from './Logo';
import './Navbar.css';
import { useState } from 'react';

const Navbar: FC = () => {
    const cartItemsCount = useSelector((state: RootState) => state.cart.items.reduce((acc, item) => acc + item.quantity, 0));
    const { currentUser } = useSelector((state: RootState) => state.user);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="navbar-logo-link">
                    <Logo size="medium" />
                </Link>

                {/* Mobile Menu Toggle */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Desktop and Mobile Links */}
                <div className={`navbar-links-container ${isMenuOpen ? 'open' : ''}`}>
                    <div className="navbar-links">
                        <Link
                            to="/"
                            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            to="/products"
                            className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Collection
                        </Link>
                        <Link
                            to="/about"
                            className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Our Story
                        </Link>
                    </div>

                    <div className="navbar-actions">
                        <Link
                            to="/cart"
                            className="action-btn cart-btn"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <ShoppingCart size={22} strokeWidth={2} />
                            {cartItemsCount > 0 && <span className="cart-badge">{cartItemsCount}</span>}
                        </Link>

                        {currentUser ? (
                            <Link
                                to="/profile"
                                className="action-btn profile-link-btn"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {currentUser.avatar ? (
                                    <img src={currentUser.avatar} alt="Profile" className="nav-avatar" />
                                ) : (
                                    <div className="avatar-placeholder">
                                        <User size={20} />
                                    </div>
                                )}
                            </Link>
                        ) : (
                            <Link
                                to="/login"
                                className="action-btn login-btn"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
