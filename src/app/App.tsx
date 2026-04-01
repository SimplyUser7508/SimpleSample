import styles from './App.module.css';
import { ThemeProvider } from '../shared/lib/theme/ThemeProvider';
import { AppRouter } from './providers/router/ui/AppRouter';
import { routes } from './providers/router/router';


function App() {
  return (
    <ThemeProvider>
      <div className={styles.appContainer}>
        <AppRouter routes={routes} />
      </div>
    </ThemeProvider>
  )
}

export default App
