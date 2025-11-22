import { AppHeader } from '@components/app-header/app-header';

import styles from './app.module.css';

export const App = (): React.JSX.Element => {
  return (
    <>
      <div className={styles.app}>
        <AppHeader />
        <main className={`${styles.main}`}>
          <h1>YOUR APP IS RUNNING NOW</h1>
        </main>
      </div>
    </>
  );
};

export default App;
