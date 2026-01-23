import { engDict } from '@/languages/eng';
import { rusDict } from '@/languages/rus';
import { Brief } from '@/pages/brief/brief';
import { Search } from '@/pages/search/search';
import { Properties } from '@/properties/Properties';
import { RoutePath } from '@/utils/route-config';
import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';

import { AppHeader } from '@components/app-header/app-header';

import { AppFooter } from '../app-footer/app-footer';

import type { TDictionary } from '@/languages/types';

import styles from './app.module.css';

export const App = (): React.JSX.Element => {
  let dict: TDictionary;

  if (navigator.language.toLowerCase().includes('ru')) {
    dict = rusDict;
  } else {
    dict = engDict;
  }

  const [currentDict, setDictionary] = useState(dict);

  const toggleDictionary = (): void => {
    currentDict === rusDict ? setDictionary(engDict) : setDictionary(rusDict);
  };

  Properties.lang.dict = currentDict;

  return (
    <>
      <div className={styles.app}>
        <AppHeader onLanguageClick={toggleDictionary} />
        <main className={`${styles.main}`}>
          <Routes>
            <Route path={RoutePath.home} element={<Brief />} />
            <Route path={RoutePath.main} element={<Brief />} />
            <Route path={RoutePath.search} element={<Search />} />
          </Routes>
        </main>
        <AppFooter />
      </div>
    </>
  );
};

export default App;
