import { Link } from "react-router-dom";
export default function NotFoundPage() { return <section className="page-message not-found">
<p className="label">Ошибка 404</p>
<h1>Такой страницы нет</h1>
<p>Возможно, ссылка устарела или адрес введён неверно.</p>
<Link className="hero-button" to="/">Вернуться на главную</Link>
</section>; }
