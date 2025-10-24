import S from './App.module.css'
import SuccessfulRequest from '../SuccessfulRequest/SuccessfulRequest'
import ErrorRequest from '../ErrorRequest/ErrorRequest'
import LoadingIndicator from '../LoadingIndicator/LoadingIndicator'

export function App(props) {
    return(
        <>
            <h2>Запрос с успешным результатом:</h2>
            <SuccessfulRequest />

            <hr />

            <h2>Запрос с ошибочным результатом:</h2>
            <ErrorRequest />

            <hr />

            <h2>Индикатор загрузки:</h2>
            <LoadingIndicator />
        </>
    )
}