import { engDict } from '@/languages/eng';
import { rusDict } from '@/languages/rus';
import { Brief } from '@/pages/brief/brief';
import { RestorePassPage } from '@/pages/restore-pass/restore-pass';
import { SandBox } from '@/pages/sandbox/sandbox';
import { Search } from '@/pages/search/search';
import { InternalErrorPage, NotFoundErrorPage } from '@/pages/service-page/service-page';
import { SigninPage } from '@/pages/signin/signin';
import { SignupPage } from '@/pages/signup/signup';
import { Properties } from '@/properties/Properties';
import { RoutePath } from '@/utils/route-config';
import { useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import { AppHeader } from '@components/app-header/app-header';

import { AppFooter } from '../app-footer/app-footer';

import type { TDictionary } from '@/languages/types';

import styles from './app.module.css';
// import { Modal } from '../modal/modal';
// import { NoteBookPropsModal } from '../modals/notebook-props/notebook-props';

export const App = (): React.JSX.Element => {
  let dict: TDictionary;

  const location = useLocation();
  //  const navigate = useNavigate();
  const background =
    (location.state as Record<string, unknown>) &&
    ((location.state as Record<string, unknown>)?.background as string);

  // const handleModalClose = (): void => {
  //   void navigate(-1);
  // }

  // const docPropsModal = (
  //   <Modal caption="Детали ингридиента" onCloseEvent={handleModalClose}>
  //     <NoteBookPropsModal />
  //   </Modal>
  // );

  if (navigator.language.toLowerCase().includes('ru')) {
    dict = rusDict;
  } else {
    dict = engDict;
  }

  const [currentDict, setDictionary] = useState(dict);

  Properties.lang.dict = { ...currentDict };

  const toggleDictionary = (): void => {
    currentDict === rusDict ? setDictionary(engDict) : setDictionary(rusDict);
  };

  return (
    <>
      <div className={styles.app}>
        <AppHeader onLanguageClick={toggleDictionary} />
        <main className={`${styles.main}`}>
          <Routes location={background || location}>
            <Route path={RoutePath.home} element={<Brief />} />
            <Route path={RoutePath.main} element={<Brief />} />
            <Route path={RoutePath.search} element={<Search />} />
            <Route path={RoutePath.sandbox} element={<SandBox />} />
            <Route path={RoutePath.signup} element={<SignupPage />} />
            <Route path={RoutePath.login} element={<SigninPage />} />
            <Route path={RoutePath.restore_pass} element={<RestorePassPage />} />
            <Route path={RoutePath.not_found} element={<NotFoundErrorPage />} />
            <Route path={RoutePath.internal_error} element={<InternalErrorPage />} />

            {/* <Route path={RoutePath.notebooks} element={<NoteBookPropsModal />} /> */}
          </Routes>
        </main>
        <AppFooter />
      </div>
    </>
  );
};

export default App;
