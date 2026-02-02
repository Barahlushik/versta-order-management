import { useEffect, useRef, useState } from 'react';
import { suggestAddress } from '../api/dadataApi';

export default function AddressInput({ value, onChange }) {
    const [suggestions, setSuggestions] = useState([]);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [highlighted, setHighlighted] = useState(-1);

    const rootRef = useRef(null);

    const hasValue = Boolean(value?.display);

    useEffect(() => {
        const query = value?.display ?? '';

        if (query.length < 3) {
            setSuggestions([]);
            setOpen(false);
            return;
        }

        let cancelled = false;

        async function load() {
            setLoading(true);
            try {
                const result = await suggestAddress(query);
                if (!cancelled) {
                    setSuggestions(result);
                    setOpen(true);
                    setHighlighted(-1);
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        }

        load();
        return () => {
            cancelled = true;
        };
    }, [value?.display]);

    function handleKeyDown(e) {
        if (!open || suggestions.length === 0) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHighlighted(h =>
                Math.min(h + 1, suggestions.length - 1)
            );
        }

        if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlighted(h =>
                Math.max(h - 1, 0)
            );
        }

        if (e.key === 'Enter' && highlighted >= 0) {
            e.preventDefault();
            selectSuggestion(suggestions[highlighted]);
        }

        if (e.key === 'Escape') {
            setOpen(false);
        }
    }

    function selectSuggestion(s) {
        const city =
            s.data.city ||
            s.data.settlement ||
            s.data.region_with_type ||
            '';

        const address = buildAddress(s.data);

        onChange({
            city,
            address,
            display: s.value,
        });

        setOpen(false);
        setSuggestions([]);
        setHighlighted(-1);
    }

    function buildAddress(data) {
        const parts = [];

        if (data.street) parts.push(`ул ${data.street}`);
        if (data.house) parts.push(`д ${data.house}`);
        if (data.block) parts.push(`стр ${data.block}`);
        if (data.flat) parts.push(`кв ${data.flat}`);

        return parts.join(', ');
    }

    useEffect(() => {
        function onClickOutside(e) {
            if (rootRef.current && !rootRef.current.contains(e.target)) {
                setOpen(false);
            }
        }
        document.addEventListener('mousedown', onClickOutside);
        return () => document.removeEventListener('mousedown', onClickOutside);
    }, []);

    return (
        <div
            className={`floating-input ${hasValue ? 'filled' : ''}`}
            ref={rootRef}
        >
            <label>Город, адрес</label>

            <input
                value={value?.display ?? ''}
                onChange={e =>
                    onChange({
                        display: e.target.value,
                        city: '',
                        address: ''
                    })
                }
                onKeyDown={handleKeyDown}
                autoComplete="off"
            />

            {open && (
                <ul className="suggestions">
                    {loading && (
                        <li className="suggestion muted">Загрузка…</li>
                    )}

                    {!loading &&
                        suggestions.map((s, i) => (
                            <li
                                key={s.value}
                                className={`suggestion ${
                                    i === highlighted ? 'active' : ''
                                }`}
                                onMouseDown={() => selectSuggestion(s)}
                            >
                                <strong>
                                    {s.data.city || s.data.settlement || s.value}
                                </strong>
                                <div className="suggestion-sub">
                                    {s.value}
                                </div>
                            </li>
                        ))}
                </ul>
            )}
        </div>
    );
}