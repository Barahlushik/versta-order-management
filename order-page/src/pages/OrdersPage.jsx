import { useEffect, useState } from 'react';
import { getOrders } from '../api/ordersApi';
import OrderModal from '../components/OrderModal';
import OrderForm from '../components/OrderForm';

export default function OrdersPage({ onSelect }) {
    const [orders, setOrders] = useState([]);
    const [showCreateModal, setShowCreateModal] = useState(false);

    const [filters] = useState({
        city: '',
        minWeight: ''
    });

    async function loadOrders() {
        const data = await getOrders();
        setOrders(data);
    }

    useEffect(() => {
        loadOrders();
    }, []);

    const filteredOrders = orders.filter(o =>
        (!filters.city ||
            o.senderCity.toLowerCase().includes(filters.city.toLowerCase()) ||
            o.recipientCity.toLowerCase().includes(filters.city.toLowerCase())) &&
        (!filters.minWeight || o.weight >= Number(filters.minWeight))
    );

    return (
        <div className="card">
            <div className="orders-header">
                <div className="orders-title">
                    <h2>Заказы</h2>
                    <button
                        className="add-button"
                        onClick={() => setShowCreateModal(true)}
                    >
                        +
                    </button>
                </div>
            </div>

            {filteredOrders.length === 0 ? (
                <div className="empty">Список заказов пуст</div>
            ) : (
                <ul className="orders-list">
                    {filteredOrders.map(o => (
                        <li
                            key={o.id}
                            className="orders-item"
                            onClick={() => onSelect(o.id)}
                        >
                            <div className="order-id">{o.id}</div>
                            <div className="order-route">
                                {o.senderCity} → {o.recipientCity}
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            <OrderModal
                open={showCreateModal}
                onClose={() => setShowCreateModal(false)}
            >
                <OrderForm
                    onCreated={async () => {
                        setShowCreateModal(false);
                        await loadOrders();
                    }}
                />
            </OrderModal>
        </div>
    );
}