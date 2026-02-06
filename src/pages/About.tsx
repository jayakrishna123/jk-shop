import type { FC } from 'react';
import './About.css';

const About: FC = () => {
    return (
        <div className="about-page">
            <div className="about-header">
                <div className="container">
                    <h1>Our Story</h1>
                    <p>Crafting elegance since 2010</p>
                </div>
            </div>

            <div className="container about-content">
                <div className="about-section">
                    <h2>Who We Are</h2>
                    <p>
                        JK Shop was founded with a simple yet ambitious vision: to redefine online fashion shopping
                        by combining premium quality with accessible luxury. What started as a small boutique
                        in New Delhi has now grown into a beloved brand trusted by thousands across India.
                    </p>
                    <p>
                        We believe that style is a personal journey, and we are here to accompany you on every step.
                        Our team of dedicated curators travels the globe to bring you finest fabrics and
                        contemporary designs that stand the test of time.
                    </p>
                </div>

                <div className="about-values">
                    <div className="value-card">
                        <h3>Quality First</h3>
                        <p>We never compromise on the quality of materials. Every stitch matters.</p>
                    </div>
                    <div className="value-card">
                        <h3>Customer Centric</h3>
                        <p>Your satisfaction is our top priority. We're here for you, 24/7.</p>
                    </div>
                    <div className="value-card">
                        <h3>Ethical Sourcing</h3>
                        <p>We continuously strive to ensure our products are sourced responsibly.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
