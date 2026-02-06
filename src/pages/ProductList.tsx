import { useState, type FC } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/mockProducts';
import './ProductList.css';

const ProductList: FC = () => {
    const [filter, setFilter] = useState<string>('all');

    const filteredProducts = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    const categories = ['all', ...new Set(products.map(p => p.category))];

    return (
        <div className="container product-list-page">
            <div className="page-header">
                <h1>Our Collection</h1>
                <div className="filters">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${filter === cat ? 'active' : ''}`}
                            onClick={() => setFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="products-grid">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ProductList;
