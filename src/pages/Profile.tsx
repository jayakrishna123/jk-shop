import { useState, type FC, type FormEvent } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState } from '../store/store';
import { logout, updateProfile } from '../store/userSlice';
import { authService } from '../services/authService';
import { mockOrders } from '../data/mockOrders';
import { formatCurrency } from '../utils/formatCurrency';
import { LogOut, Package, User as UserIcon, Settings, LayoutGrid } from 'lucide-react';
import './Profile.css';

type Tab = 'overview' | 'orders' | 'settings';

const Profile: FC = () => {
    const { currentUser } = useSelector((state: RootState) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<Tab>('overview');

    // Local state for settings form
    const [name, setName] = useState(currentUser?.name || '');
    const [email, setEmail] = useState(currentUser?.email || '');
    const [isSaving, setIsSaving] = useState(false);

    if (!currentUser) {
        navigate('/login');
        return null;
    }

    const handleLogout = async () => {
        await authService.logout();
        dispatch(logout());
        navigate('/');
    };

    const handleSaveProfile = async (e: FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        dispatch(updateProfile({ name, email }));
        setIsSaving(false);
        alert('Profile updated successfully!');
    };

    const renderOverview = () => (
        <div className="overview-tab">
            <div className="section-header">
                <LayoutGrid size={24} />
                <h2>Account Overview</h2>
            </div>
            <p>Welcome back, <strong>{currentUser.name}</strong>!</p>
            <p className="mt-2 text-muted">
                Navigate through the tabs to view your recent orders or update your account details.
            </p>

            <div className="profile-grid" style={{ marginTop: '2rem' }}>
                <div className="profile-card" onClick={() => setActiveTab('orders')} style={{ cursor: 'pointer' }}>
                    <div className="card-header">
                        <Package size={24} className="text-primary" />
                        <h3>My Orders</h3>
                    </div>
                    <p>{mockOrders.length} Recent Orders</p>
                </div>
                <div className="profile-card" onClick={() => setActiveTab('settings')} style={{ cursor: 'pointer' }}>
                    <div className="card-header">
                        <Settings size={24} className="text-primary" />
                        <h3>Settings</h3>
                    </div>
                    <p>Update Profile & Security</p>
                </div>
            </div>
        </div>
    );

    const renderOrders = () => (
        <div className="orders-tab">
            <div className="section-header">
                <Package size={24} />
                <h2>Order History</h2>
            </div>
            <div className="orders-list">
                {mockOrders.map(order => (
                    <div key={order.id} className="order-card">
                        <div className="order-header">
                            <div>
                                <span className="order-id">#{order.id}</span>
                                <span className="order-date">{new Date(order.date).toLocaleDateString()}</span>
                            </div>
                            <span className={`order-status status-${order.status}`}>{order.status}</span>
                        </div>
                        <div className="order-items">
                            {order.items.map(item => (
                                <div key={item.id} className="order-item-row">
                                    <img src={item.image} alt={item.name} className="order-item-image" />
                                    <div className="order-item-details">
                                        <div className="order-item-name">{item.name}</div>
                                        <div className="order-item-price">Qty: {item.quantity} × {formatCurrency(item.price)}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="order-total">
                            Total: {formatCurrency(order.total)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    const renderSettings = () => (
        <div className="settings-tab">
            <div className="section-header">
                <Settings size={24} />
                <h2>Account Settings</h2>
            </div>
            <form onSubmit={handleSaveProfile} className="settings-form">
                <div className="form-group">
                    <label>Full Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Email Address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn-primary save-btn" disabled={isSaving}>
                    {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
            </form>
        </div>
    );

    return (
        <div className="container profile-page">
            <div className="profile-header">
                <div className="profile-avatar">
                    {currentUser.avatar ? (
                        <img src={currentUser.avatar} alt={currentUser.name} />
                    ) : (
                        <UserIcon size={40} />
                    )}
                </div>
                <div className="profile-info">
                    <h1>{currentUser.name}</h1>
                    <p>{currentUser.email}</p>
                    {currentUser.isPremium && <span className="premium-badge">Premium Member</span>}
                </div>
            </div>

            <div className="profile-tabs">
                <button
                    className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                    onClick={() => setActiveTab('overview')}
                >
                    <LayoutGrid size={18} /> Overview
                </button>
                <button
                    className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
                    onClick={() => setActiveTab('orders')}
                >
                    <Package size={18} /> Orders
                </button>
                <button
                    className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
                    onClick={() => setActiveTab('settings')}
                >
                    <Settings size={18} /> Settings
                </button>
            </div>

            <div className="profile-content">
                {activeTab === 'overview' && renderOverview()}
                {activeTab === 'orders' && renderOrders()}
                {activeTab === 'settings' && renderSettings()}
            </div>

            <div className="logout-section">
                <button onClick={handleLogout} className="logout-btn">
                    <LogOut size={18} /> Logout
                </button>
            </div>
        </div>
    );
};

export default Profile;
