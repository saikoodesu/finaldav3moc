import style from './page.module.css';
import Link from 'next/link';

export default function Home() {
    return (
        <main className={style.main}>
            <h1 className={style.title}>AnimePalace</h1>
            <p className={style.description}>No more animes left to watch? 
                <span>Discover more right here with the best selection of animes there is!</span>
            </p>
          <Link href="/anime">
            <button className={style.button}>Get Started!</button>
          </Link>  
        </main>
    );
}