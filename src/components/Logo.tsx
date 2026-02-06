import type { FC } from 'react';
import './Logo.css';

interface LogoProps {
    variant?: 'light' | 'dark';
    size?: 'small' | 'medium' | 'large';
}

const Logo: FC<LogoProps> = ({ variant = 'dark', size = 'medium' }) => {
    return (
        <div className={`app-logo logo-${variant} logo-${size}`}>
            <div className="logo-icon">
                <div className="logo-shape"></div>
                <span className="logo-monogram">JK</span>
            </div>
            <span className="logo-text">Shop</span>
        </div>
    );
};

export default Logo;
