import { Link } from 'react-router-dom'

export default function Header() {
    console.log("node_modules/zod-validation-error/hexlet (-lock.json)");
    
    return (
        <header className="header">
            <nav>
                <ul>
                    <li><Link to="/">Главная</Link></li>
                    <li><Link to="/entities">Список</Link></li>
                    <li><Link to="/auth">Авторизация</Link></li>
                </ul>
            </nav>
        </header>
    )
}