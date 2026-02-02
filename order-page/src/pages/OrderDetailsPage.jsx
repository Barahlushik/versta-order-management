import { useEffect, useState } from 'react';
import { getOrderById } from '../api/ordersApi';

export default function OrderDetailsPage({ orderId, onBack }) {
    const [order, setOrder] = useState(null);

    useEffect(() => {
        getOrderById(orderId).then(setOrder);
    }, [orderId]);

    if (!order) return <div>Loading...</div>;

    function formatDate(value) {
        if (!value) return '—';

        const date = new Date(value);
        return new Intl.DateTimeFormat('ru-RU', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }).format(date);
    }

    return (
        <div className="card">
            <h2>Детали заказа</h2>
            <p><b>ID</b> {order.id}</p>
            <p>
                <b>Отправитель</b><br />
                {order.senderCity}, {order.senderAddress}
            </p>
            <p>
                <b>Получатель</b><br />
                {order.recipientCity}, {order.recipientAddress}
            </p>
            <p><b>Вес</b> {order.weight} кг</p>
            <p>
                <b>Дата забора</b> {formatDate(order.pickupDate)}
            </p>
            <p>
                <b>Создано</b> {formatDate(order.createdAt)}
            </p>
            <button  className="button-primary" onClick={onBack}>Назад</button>
        </div>
    );
}