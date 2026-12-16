
import Link from "next/link";
import style from "./Header.module.css";

export default function Header() {
    return (
        <header className={style.header}>
            <h1 className={style.logo}>
                AnimePalace
            </h1>

            <nav className={style.nav}>
                <Link href="/">About</Link>
                <Link href="/anime">Anime</Link>
                <Link href="/library">Library</Link>
            </nav>
        </header>
    );
}
