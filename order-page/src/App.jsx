import { useState } from 'react';
import OrdersPage from './pages/OrdersPage';
import OrderDetailsPage from './pages/OrderDetailsPage';

export default function App() {
    const [selectedOrderId, setSelectedOrderId] = useState(null);
    const [refresh] = useState(0);

    if (selectedOrderId) {
        return <OrderDetailsPage orderId={selectedOrderId} onBack={() => setSelectedOrderId(null)} />;
    }

    return (
        <>
            <OrdersPage key={refresh} onSelect={setSelectedOrderId} />
        </>
    );
}
