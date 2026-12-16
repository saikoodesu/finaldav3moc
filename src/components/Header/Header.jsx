
import Link from "next/link";
import style from "./Header.module.css";

export default function Header() {
    return (
        <header className={style.header}>
            <Link href="/" className={style.logo}>
                AnimePalace
            </Link>

            <nav className={style.nav}>
                <Link href="/">Home</Link>
                <Link href="/anime">Anime</Link>
                <Link href="/library">Library</Link>
            </nav>
        </header>
    );
}
