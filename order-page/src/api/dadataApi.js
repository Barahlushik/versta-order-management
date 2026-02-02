const DADATA_URL =
    'https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address';

const TOKEN = "86cdbb33a14d0740d976bb08cc1aa4937b54e5fc";

export async function suggestAddress(query) {
    if (!query || query.length < 3) {
        return [];
    }

    const response = await fetch(DADATA_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Token ${TOKEN}`,
        },
        body: JSON.stringify({ query }),
    });

    if (!response.ok) {
        throw new Error('DaData request failed');
    }

    const data = await response.json();
    return data.suggestions;
}