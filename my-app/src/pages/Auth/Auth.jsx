import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header'
import Layout from '../../components/Layout/Layout'
import { useFormInput } from '../../hooks/useFormInput'
import { useState } from 'react'

export default function Auth() {
    const email = useFormInput('')
    const password = useFormInput('')
    const [error, setError] = useState(null)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (email.value === 'test@example.com' && password.value === '123') {
            alert('Успешный вход')
            setError(null)
        } else {
            setError('Неверный логин или пароль')
        }
    }

    return (
        <Layout>
            <Header />
            <main>
                <h1>Авторизация</h1>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '15px' }}>
                        <label>Email: </label>
                        <input type="email" required {...email} />
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <label>Пароль: </label>
                        <input type="password" required {...password} />
                    </div>
                    {error && <div className="error-message">{error}</div>}
                    <button type="submit">Войти</button>
                </form>
                <p style={{ marginTop: '20px' }}>
                    <small>Тестовые данные: test@example.com / 123</small>
                </p>
                <Link to="/">На главную</Link>
            </main>
        </Layout>
    )
}