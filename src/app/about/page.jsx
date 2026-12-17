import styles from "./page.module.css";

export default function About() {
    return (
        <main className={styles.main}>
        <h1 className={styles.title}>About AnimePalace</h1>
        <section className={styles.content}>
            <h2>Welcome to AnimePalace!</h2>
            <p>
                AnimePalace is a place for anime fans to discover, explore, and organize their favorite anime.
            </p>
            <h2>What can you do here?</h2>
            <p>
                Explore a collection of anime search for titles, view information about different series, and build your own personal anime library.
            </p>
            <h2>Our Goal</h2>
            <p>
                Our goal is to make discovering and keeping track of anime simple and enjoyable.
            </p>
            </section>
        </main>
    );
}