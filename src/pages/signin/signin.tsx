import { AppButton } from '@/components/app-button/app-button';
import { AppInput } from '@/components/app-input/app-input';
import { AppLink } from '@/components/app-link/app-link';
import { DialogpPage } from '@/components/dialog-page/dialog-page';
import { Properties } from '@/properties/Properties';
import { RoutePath } from '@/utils/route-config';

import type { TDialogPageProps } from '@/components/dialog-page/dialog-page';

export const SigninPage = (): React.JSX.Element => {
  const content = (
    <>
      <AppInput
        caption={Properties.lang.dict.popups.email}
        inputId={'useremail'}
        inputType={'text'}
        placeHolder={Properties.lang.dict.popups.enterEmail}
      ></AppInput>

      <AppInput
        caption={Properties.lang.dict.popups.password}
        inputId={'userpassword'}
        inputType={'password'}
        placeHolder={Properties.lang.dict.popups.enterPassword}
      ></AppInput>

      <AppButton
        onClick={() => {
          alert('Work!');
        }}
        caption={Properties.lang.dict?.popups.signIn}
      ></AppButton>

      <AppLink
        caption={Properties.lang.dict.popups.signUp}
        navigateTo={RoutePath.signup}
      ></AppLink>
      <AppLink
        caption={Properties.lang.dict.popups.forgotPassword}
        navigateTo={RoutePath.restore_pass}
      ></AppLink>
    </>
  );
  const props: TDialogPageProps = {
    caption: Properties.lang.dict.popups.signinTitle,
    children: content,
  };

  return <DialogpPage {...props} />;
};
