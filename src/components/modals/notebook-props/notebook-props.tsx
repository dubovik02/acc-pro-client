import { AppInput } from '@/components/app-input/app-input';
import { Modal } from '@/components/modal/modal';
import { Properties } from '@/properties/Properties';
import { useNavigate } from 'react-router-dom';

export const NoteBookPropsModal = (): React.JSX.Element => {
  const navigate = useNavigate();

  const handleModalClose = (): void => {
    void navigate(-1);
  };

  return (
    <Modal
      caption={Properties.lang.dict.popups.notebookPropTitle}
      onCloseEvent={handleModalClose}
      content={
        <>
          <AppInput inputId={'doctitle'} inputType={'text'}></AppInput>
          <AppInput inputId={'docdesc'} inputType={'text'}></AppInput>
        </>
      }
    ></Modal>
  );
};
