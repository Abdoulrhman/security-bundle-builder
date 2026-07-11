import { SystemProvider } from "./context/SystemContext";
import { Builder } from "./components/Builder";
import { ReviewPanel } from "./components/ReviewPanel/ReviewPanel";
import styles from "./App.module.css";

function App() {
  return (
    <SystemProvider>
      <div className={styles.shell}>
        <div className={styles.grid}>
          <Builder />
          <ReviewPanel />
        </div>
      </div>
    </SystemProvider>
  );
}

export default App;
