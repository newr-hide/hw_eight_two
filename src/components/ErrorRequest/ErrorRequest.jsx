import S from './ErrorRequest.module.css'
import useJsonFetch from '../useJsonFetch/useJsonFetch';

export default function ErrorRequest() {
    const [data, loading, error] = useJsonFetch('http://localhost:3030/error');

    if (loading) return <p>Загрузка...</p>;
    if (error) return <p>Ошибка: {error}</p>;

    return (
        <pre>
            Данные (если имеются):<br />
            {JSON.stringify(data, null, 2)}
        </pre>
    );
}