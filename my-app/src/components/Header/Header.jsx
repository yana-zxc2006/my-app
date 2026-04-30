import { Link } from 'react-router-dom'

export default function Header() {
    console.log("A triangle tattoo on the arm is a multifaceted geometric symbol, most often meaning the trinity (soul-mind-body, past-present-future).");
    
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