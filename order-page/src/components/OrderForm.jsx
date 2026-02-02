import {useState} from "react";
import {createOrder} from "../api/ordersApi.js";
import AddressInput from "./AddressInput.jsx";

export default function OrderForm({ onCreated }) {
    const [form, setForm] = useState({
        sender: { city: '', address: '', display: '' },
        recipient: { city: '', address: '', display: '' },
        weight: '',
        pickupDate: '',
    });
    const [submitting, setSubmitting] = useState(false);

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);
        try {
            const payload = {
                senderCity: form.sender.city,
                senderAddress: form.sender.address,
                recipientCity: form.recipient.city,
                recipientAddress: form.recipient.address,
                weight: Number(form.weight),
                pickupDate: form.pickupDate,
            };

            await createOrder(payload);
            onCreated();
        } catch (err) {
            console.error('Create order failed', err);
            alert('Ошибка при создании заказа');
        } finally {
            setSubmitting(false);
        }
    }

    function getTodayDate() {
        const now = new Date();
        return now.toISOString().split('T')[0];
    }


    return (
        <form className="form" onSubmit={handleSubmit}>
            <h3>Новый заказ</h3>
            Отправитель
            <AddressInput
                label="Откуда"
                value={form.sender}
                onChange={v => setForm({ ...form, sender: v })}
            />
            Получатель
            <AddressInput
                label="Куда"
                value={form.recipient}
                onChange={v => setForm({ ...form, recipient: v })}
            />

            <label>
                Вес (кг)
                <input
                    name="weight"
                    type="number"
                    step="0.01"
                    value={form.weight}
                    onChange={handleChange}
                    required
                />
            </label>

            <label>
                Дата забора
                <input
                    name="pickupDate"
                    type="date"
                    min={getTodayDate()}
                    value={form.pickupDate}
                    onChange={handleChange}
                    required
                />
            </label>

            <button type="submit">Создать</button>
        </form>
    );
}