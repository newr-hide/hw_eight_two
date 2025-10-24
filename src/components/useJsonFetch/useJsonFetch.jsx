import { useState, useEffect } from 'react';

export default function useJsonFetch(url, options = {}) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let didCancel = false;

        async function fetchData() {
            try {
                const response = await fetch(url, options);

                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }

                const jsonResponse = await response.json();

                if (!didCancel) {
                    setData(jsonResponse);
                    setError(null);
                }
            } catch (err) {
                if (!didCancel) {
                    setError(err.message || err.toString());
                }
            } finally {
                if (!didCancel) {
                    setLoading(false);
                }
            }
        }

        fetchData();

        return () => {
            didCancel = true;
        };
    }, [url, options]);

    return [data, loading, error];
}