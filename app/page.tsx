import Header from "./components/Header";
import Footer from "./components/Footer";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <Header />
      <h1 className={styles.title}>Intern Training Portal</h1>
      <Footer />
    </main>
  );
}