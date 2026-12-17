"use client";

import style from "./error.module.css";

export default function Error({ error, reset }) {
    return (
        <main className={style.main}>
            <h1>Something went wrong!</h1>
            <p>{error.message}</p>
            <button onClick={() => reset()}>
                Try Again
            </button>
        </main>
    );
}