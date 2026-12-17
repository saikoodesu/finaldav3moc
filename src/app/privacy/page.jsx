
import styles from "./page.module.css";

export default function Privacy() {
    return (
    <main className={styles.main}>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.updated}>
            Last updated: December 17, 2026
        </p>
        <section className={styles.content}>
            <h2>1. Information We Store</h2>
            <p>
                AnimePalace stores your personal anime library locally in your browser using localStorage. This includes saved anime and their selected categories.
            </p>
            <h2>2. How Your Data Is Used</h2>
            <p>
                Your saved library is used to display and organize your anime collection. It is stored on your device rather than in an AnimePalace user account.
            </p>
            <h2>3. Third-Party Services</h2>
            <p>
                AnimePalace uses the AniList API to retrieve anime information, including titles, descriptions, ratings, and cover images. Requests to AniList are subject to its own privacy practices.
            </p>
            <h2>4. Data Removal</h2>
            <p>
                You can remove anime from your library directly through the website. Clearing your browser's site data will also remove your locally stored library.
            </p>
            <h2>5. External Links</h2>
            <p>
                AnimePalace may contain links to external platforms, such as Telegram. We are not responsible for the privacy practices of third-party websites.
            </p>
            <h2>6. Contact</h2>
            <p>
                For questions about this Privacy Policy, you can reach us through our official Telegram channel.
            </p>
        </section>
    </main>
);
}
