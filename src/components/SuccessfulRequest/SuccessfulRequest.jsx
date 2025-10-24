import S from './SuccessfulRequest.module.css'
import useJsonFetch from '../useJsonFetch/useJsonFetch';

export default function SuccessfulRequest() {
    const [data, loading, error] = useJsonFetch('http://localhost:3030/data');

    if (loading) return <p>Загрузка...</p>;
    if (error) return <p>{error}</p>;

    return (
        <pre>
            Полученные данные:<br />
            {JSON.stringify(data, null, 2)}
        </pre>
    );
}