import { AppButton } from '@/components/app-button/app-button';
import { AppInput } from '@/components/app-input/app-input';
import { AppLink } from '@/components/app-link/app-link';
import { DialogpPage } from '@/components/dialog-page/dialog-page';
import { Properties } from '@/properties/Properties';
import { RoutePath } from '@/utils/route-config';

import type { TDialogPageProps } from '@/components/dialog-page/dialog-page';

export const SignupPage = (): React.JSX.Element => {
  const content = (
    <>
      <AppInput
        caption={Properties.lang.dict.popups.name}
        inputId={'userid'}
        inputType={'text'}
        placeHolder={Properties.lang.dict.popups.enterName}
      ></AppInput>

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

      <AppInput
        caption={Properties.lang.dict.popups.repeatPassword}
        inputId={'passwordrepeat'}
        inputType={'password'}
        placeHolder={Properties.lang.dict.popups.enterPassword}
        errorText="Passwords are not the same"
      ></AppInput>

      <AppButton
        onClick={() => {
          alert('Work!');
        }}
        caption={Properties.lang.dict?.popups.signUp}
      ></AppButton>

      <AppLink
        caption={Properties.lang.dict.popups.signIn}
        navigateTo={RoutePath.login}
      ></AppLink>
    </>
  );
  const props: TDialogPageProps = {
    caption: Properties.lang.dict.popups.signupTitle,
    children: content,
  };

  return <DialogpPage {...props} />;
};
