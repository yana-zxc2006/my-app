import { useState, useEffect } from "react";
import { fetchEntities } from "../services/apiClient";

export function useEntityList() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        (async () => {
            setLoading(true);
            try {
                const result = await fetchEntities();
                setData(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    return { data, loading, error };
}