import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header'
import Layout from '../../components/Layout/Layout'

export default function Home() {
    return (
        <Layout>
            <Header />
            <main>
                <h1>Добро пожаловать</h1>
                <p>Это универсальный сайт на React + Node.js.</p>
                <Link to="/entities">
                    <button>Список сущностей</button>
                </Link>
            </main>
        </Layout>
    )
}