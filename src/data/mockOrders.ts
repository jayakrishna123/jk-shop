export interface OrderItem {
    id: string;
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
}

export interface Order {
    id: string;
    userId: string;
    date: string;
    total: number;
    status: 'Delivered' | 'Processing' | 'Shipped' | 'Cancelled';
    items: OrderItem[];
}

export const mockOrders: Order[] = [
    {
        id: 'ORD-7782',
        userId: 'u_12345',
        date: '2024-01-15',
        total: 84.98,
        status: 'Delivered',
        items: [
            {
                id: 'oi_1',
                productId: '1',
                name: 'Premium Oxford Shirt',
                price: 59.99,
                quantity: 1,
                image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=200'
            },
            {
                id: 'oi_2',
                productId: '2',
                name: 'Classic White Tee',
                price: 24.99,
                quantity: 1,
                image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=200'
            }
        ]
    },
    {
        id: 'ORD-9921',
        userId: 'u_12345',
        date: '2024-02-02',
        total: 129.99,
        status: 'Processing',
        items: [
            {
                id: 'oi_3',
                productId: '3',
                name: 'Leather Formal Shoes',
                price: 129.99,
                quantity: 1,
                image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=200'
            }
        ]
    }
];
