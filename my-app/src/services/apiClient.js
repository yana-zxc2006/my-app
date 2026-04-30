const API_BASE = '/api'

export const fetchEntities = async () => {
    const res = await fetch(`${API_BASE}/entities`)
    if (!res.ok) throw new Error('Ошибка загрузки списка')
    return res.json()
}

export const fetchEntityById = async (id) => {
    const res = await fetch(`${API_BASE}/entities/${id}`)
    if (!res.ok) throw new Error('Элемент не найден')
    return res.json()
}