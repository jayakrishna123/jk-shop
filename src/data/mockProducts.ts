export interface Product {
    id: string;
    name: string;
    price: number;
    category: 'shirt' | 't-shirt' | 'shoes' | 'formal';
    image: string;
    description: string;
    rating: number;
}

export const products: Product[] = [
    {
        id: '1',
        name: 'Premium Oxford Shirt',
        price: 59.99,
        category: 'shirt',
        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=600',
        description: 'High-quality cotton Oxford shirt for formal and casual occasions.',
        rating: 4.5
    },
    {
        id: '2',
        name: 'Classic White Tee',
        price: 24.99,
        category: 't-shirt',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600',
        description: 'Essential white t-shirt made from organic cotton.',
        rating: 4.8
    },
    {
        id: '3',
        name: 'Leather Formal Shoes',
        price: 129.99,
        category: 'shoes',
        image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=600',
        description: 'Handcrafted leather shoes for the perfect professional look.',
        rating: 4.9
    },
    {
        id: '4',
        name: 'Navy Blue Blazer',
        price: 199.99,
        category: 'formal',
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600',
        description: 'Slim-fit navy blazer, perfect for meetings and events.',
        rating: 4.7
    },
    {
        id: '5',
        name: 'Running Sneakers',
        price: 89.99,
        category: 'shoes',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600',
        description: 'Lightweight sneakers designed for performance and comfort.',
        rating: 4.6
    }
];
