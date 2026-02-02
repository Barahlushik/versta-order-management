const API_BASE = 'http://localhost:8080/api/v1/orders';

export async function createOrder(order) {
    const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
    });

    const data = await res.json();

    if (!res.ok) {
        console.error('Backend error:', data);
        throw new Error(data?.title || 'Failed to create order');
    }

    return data;
}

export async function getOrders() {
    const res = await fetch(API_BASE);
    return res.json();
}

export async function getOrderById(id) {
    const res = await fetch(`${API_BASE}/${id}`);
    return res.json();
}
