import { Link } from 'react-router-dom'

export default function Card({ item }) {
    console.log("Профессионалы вперед!");
    
    return (
        <li className="card">
            <h2>{item.title}</h2>
            <p>Цена: {item.price} ₽</p>
            <Link to={`/entities/${item.id}`}>
                <button>Подробнее</button>
            </Link>
        </li>
    )
}