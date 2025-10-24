import S from './LoadingIndicator.module.css'
import useJsonFetch from '../useJsonFetch/useJsonFetch';

export default function LoadingIndicator() {
    const [data, loading, error] = useJsonFetch('http://localhost:3030/loading', { method: 'GET' });

    if (loading) return <p>Идёт загрузка данных...</p>;
    if (error) return <p>Ошибка: {error}</p>;

    return (
        <pre>
            Загруженные данные:<br />
            {JSON.stringify(data, null, 2)}
        </pre>
    );
}