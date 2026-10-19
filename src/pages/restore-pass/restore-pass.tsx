import { AppButton } from '@/components/app-button/app-button';
import { AppInput } from '@/components/app-input/app-input';
import { AppLink } from '@/components/app-link/app-link';
import { DialogpPage } from '@/components/dialog-page/dialog-page';
import { Properties } from '@/properties/Properties';
import { RoutePath } from '@/utils/route-config';

import type { TDialogPageProps } from '@/components/dialog-page/dialog-page';

export const RestorePassPage = (): React.JSX.Element => {
  const content = (
    <>
      <AppInput
        caption={Properties.lang.dict.popups.enterRegEmail}
        inputId={'useremail'}
        inputType={'text'}
        placeHolder={Properties.lang.dict.popups.enterEmail}
      ></AppInput>

      <AppButton
        onClick={() => {
          alert('Work!');
        }}
        caption={Properties.lang.dict?.popups.restorePassword}
      ></AppButton>

      <AppLink
        caption={Properties.lang.dict.popups.signIn}
        navigateTo={RoutePath.login}
      ></AppLink>
    </>
  );
  const props: TDialogPageProps = {
    caption: Properties.lang.dict.popups.restorePassTitle,
    children: content,
  };

  return <DialogpPage {...props} />;
};
