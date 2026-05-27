import { Header } from "./components/layout/Header/Header.jsx";
import { QuestionsPage } from "./pages/QuestionsPage.jsx";
import { Footer } from "./components/layout/Footer/Footer.jsx";
import styles from "./App.module.css";

export default function App() {
  return (
    <div className={styles.app}>
      <Header />
      <QuestionsPage />
      <Footer />
    </div>
  );
}
