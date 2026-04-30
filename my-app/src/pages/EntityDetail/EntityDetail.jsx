import Spinner from '../../components/Spinner/Spinner'

import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'
import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Header from '../../components/Header/Header'
import Layout from '../../components/Layout/Layout'
import { fetchEntityById } from '../../services/apiClient'

export default function EntityDetail() {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const result = await fetchEntityById(Number(id))
        setItem(result)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  if (loading) return <Spinner />
  if (error) return <ErrorMessage message={error} />
  if (!item) return <ErrorMessage message="Сущность не найдена" />

  return (
    <Layout>
      <Header />
      <main>
        <h1>{item.title}</h1>
        <p>Цена: {item.price} ₽</p>
        <p>Детали сущности.</p>
        <Link to="/entities">
          <button>Назад к списку</button>
        </Link>
      </main>
    </Layout>
  )
}