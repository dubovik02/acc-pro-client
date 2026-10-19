// import { CloseIcon } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';
import ReactDOM from 'react-dom';

import { ModalOverlay } from '../modal-overlay/modal-overlay';

import type { TModalProps } from '@/utils/types';
import type { SyntheticEvent } from 'react';

import styles from './modal.module.css';

//import closeIco from '../../../public/close.png';

export const Modal = (props: TModalProps): React.JSX.Element => {
  const escEvent = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') {
      props.onCloseEvent!.call([]);
    }
  };

  const modalOnClick = (event: SyntheticEvent): void => {
    event.stopPropagation();
  };

  useEffect(() => {
    window.addEventListener('keydown', escEvent);
    return (): void => {
      window.removeEventListener('keydown', escEvent);
    };
  }, []);

  const rootElem = document.getElementById('modals');

  const content = (
    <div className={styles.container} onClick={modalOnClick}>
      <form className={styles.form}>
        <p className={styles.title}>{props.caption}</p>
        {props.content}
      </form>
    </div>
  );

  return ReactDOM.createPortal(
    <>
      <ModalOverlay onCloseEvent={props.onCloseEvent} content={content}></ModalOverlay>
    </>,
    rootElem!
  );
};
