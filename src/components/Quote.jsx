// src/components/Quote.js
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRandomQuote } from "../features/quote/quoteSlice";
import styles from "./Quote.module.css";

const Quote = () => {
  const dispatch = useDispatch();
  const { text, author, status, error } = useSelector((state) => state.quote);

  useEffect(() => {
    dispatch(fetchRandomQuote());
  }, [dispatch]);

  const handleNewQuote = () => {
    dispatch(fetchRandomQuote());
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Random Quote</h2>

      {status === "loading" && <p className={styles.loading}>Loading...</p>}
      {status === "failed" && <p className={styles.error}>Error: {error}</p>}

      {status === "succeeded" && (
        <div className={styles.quoteBox}>
          <p className={styles.quote}>"{text}"</p>
          <p className={styles.author}>— {author}</p>
        </div>
      )}

      <button
        className={styles.button}
        onClick={handleNewQuote}
        disabled={status === "loading"}
      >
        {status === "loading" ? "Loading..." : "New Quote"}
      </button>
    </div>
  );
};

export default Quote;
