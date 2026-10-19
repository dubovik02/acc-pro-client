import { Properties } from '@/properties/Properties';
import { RoutePath } from '@/utils/route-config';
import { Link } from 'react-router-dom';

import styles from './service-page.module.css';

type TCodeErrorProps = {
  toPath: string;
  codeError: string;
  pageSubtitle: string;
  pageText: string;
  linkText: string;
};

export const ServicePage = (props: TCodeErrorProps): React.JSX.Element => {
  return (
    <>
      <div className={styles.codeErrorPage}>
        <span className={styles.title}>{props.codeError}</span>
        <span className={styles.subtitle}>{props.pageSubtitle}</span>
        <span className={styles.subtitle}>{props.pageText}</span>
        <div className={styles.buttonContainer}>
          <Link to={props.toPath} className={styles.applink}>
            {props.linkText}
          </Link>
        </div>
      </div>
    </>
  );
};

export const NotFoundErrorPage = (): React.JSX.Element => {
  const props = {
    toPath: RoutePath.main,
    codeError: '404',
    pageSubtitle: Properties.lang.dict?.notfound.title
      ? Properties.lang.dict?.notfound.title
      : 'undefined',
    pageText: Properties.lang.dict?.notfound.subtitle
      ? Properties.lang.dict?.notfound.subtitle
      : 'undefined',
    linkText: Properties.lang.dict?.notfound.linkCaption
      ? Properties.lang.dict?.notfound.linkCaption
      : 'undefined',
  };

  return <ServicePage {...props}></ServicePage>;
};

export const InternalErrorPage = (): React.JSX.Element => {
  const props = {
    toPath: RoutePath.main,
    codeError: '500',
    pageSubtitle: Properties.lang.dict?.notfound.title
      ? Properties.lang.dict?.internalError.title
      : 'undefined',
    pageText: Properties.lang.dict?.notfound.subtitle
      ? Properties.lang.dict?.internalError.subtitle
      : 'undefined',
    linkText: Properties.lang.dict?.notfound.linkCaption
      ? Properties.lang.dict?.internalError.linkCaption
      : 'undefined',
  };

  return <ServicePage {...props}></ServicePage>;
};
