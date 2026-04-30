import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header'
import Layout from '../../components/Layout/Layout'
import Card from '../../components/Card/Card'
import Spinner from '../../components/Spinner/Spinner'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'
import { useEntityList } from '../../hooks/useEntityList'

export default function EntityList() {
  const { data, loading, error } = useEntityList()

  if (loading) return <Spinner />
  if (error) return <ErrorMessage message={error} />

  return (
    <Layout>
      <Header />
      <main>
        <h1>Список сущностей</h1>
        <ul className="entity-list">
          {data.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </ul>
        <Link to="/auth">
          <button>Страница авторизации</button>
        </Link>
      </main>
    </Layout>
  )
}