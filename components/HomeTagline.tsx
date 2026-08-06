import styles from "./HomeTagline.module.css";

export const TAGLINE_COPY = (
  <>
    Skinstric developed an A.I. that creates a
    <br />
    highly-personalised routine tailored to
    <br />
    what your skin needs.
  </>
);

export const HomeTagline = () => {
  return <p className={styles.tagline}>{TAGLINE_COPY}</p>;
};
