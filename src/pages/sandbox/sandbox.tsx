import { AppMenu } from '@/components/app-menu/app-menu';
import { AppMessageDialog } from '@/components/app-message-dialog/app-message-dialog';
import { AppGrid } from '@/components/app-sb-grid/app-grid';
import { AppTabList } from '@/components/app-tab-list/app-tab-list';
import { Properties } from '@/properties/Properties';
import { defaultFlowGridProps, defaultStockGridProps } from '@/utils/gridUtils';
import GUIDGenerator from '@/utils/GUIDGenerator';
import { useState } from 'react';

import calcIco from '../../../public/calc.png';
import openIco from '../../../public/folder.png';
import likeIco from '../../../public/like32.png';
import newIco from '../../../public/new-doc.png';
import printIco from '../../../public/printer.png';
import reloadIco from '../../../public/reload.png';
import saveIco from '../../../public/save.png';
import saveCopyIco from '../../../public/savecopy.png';
import propsIco from '../../../public/setting.png';
import viewIco from '../../../public/view64.png';

import type { TAppMenuItemProps } from '@/components/app-menu-item/app-menu-item';

import styles from './sandbox.module.css';

export const SandBox = (): React.JSX.Element => {
  const test = (): void => alert('Work');

  const [modalW, setModalW] = useState(false);

  const modal = (
    <AppMessageDialog
      messageType={'info'}
      message={'Info about info dialog!'}
      onCloseEvent={function (): void {
        setModalW(false);
      }}
    ></AppMessageDialog>
  );

  const menuOpen: TAppMenuItemProps = {
    action: () => setModalW(true),
    caption: Properties.lang.dict?.sandbox.menu.open,
    icon: openIco,
  };

  const menuSave: TAppMenuItemProps = {
    action: test,
    caption: Properties.lang.dict?.sandbox.menu.save,
    icon: saveIco,
  };

  const menuSaveCopy: TAppMenuItemProps = {
    action: test,
    caption: Properties.lang.dict?.sandbox.menu.saveCopy,
    icon: saveCopyIco,
  };

  const menuRefresh: TAppMenuItemProps = {
    action: test,
    icon: reloadIco,
  };

  const menuNew: TAppMenuItemProps = {
    action: test,
    caption: Properties.lang.dict?.sandbox.menu.new,
    icon: newIco,
  };

  const menuPrint: TAppMenuItemProps = {
    action: test,
    caption: Properties.lang.dict?.sandbox.menu.print,
    icon: printIco,
  };

  const menuProps: TAppMenuItemProps = {
    action: () => test,
    caption: Properties.lang.dict?.sandbox.menu.props,
    icon: propsIco,
  };

  const menuCalc: TAppMenuItemProps = {
    action: test,
    caption: Properties.lang.dict?.sandbox.menu.calc,
    icon: calcIco,
  };

  const menuLike: TAppMenuItemProps = {
    action: test,
    icon: likeIco,
  };

  const menuViews: TAppMenuItemProps = {
    action: test,
    icon: viewIco,
  };

  return (
    <section className={styles.sbContainer}>
      <AppMenu
        menuItems={[
          menuRefresh,
          menuNew,
          menuOpen,
          menuSave,
          menuSaveCopy,
          menuPrint,
          menuProps,
          menuCalc,
          menuLike,
          menuViews,
        ]}
      />
      <AppTabList
        tabsContent={[
          {
            tabIndex: GUIDGenerator.createId(),
            tabCaption: Properties.lang.dict?.sandbox.grids.incomeTitle,
            tabContent: <AppGrid {...defaultStockGridProps}></AppGrid>,
          },
          {
            tabIndex: GUIDGenerator.createId(),
            tabCaption: Properties.lang.dict?.sandbox.grids.flowTitle,
            tabContent: <AppGrid {...defaultFlowGridProps}> </AppGrid>,
            isActive: true,
          },
          {
            tabIndex: GUIDGenerator.createId(),
            tabCaption: Properties.lang.dict?.sandbox.grids.outcomeTitle,
            tabContent: <AppGrid {...defaultStockGridProps}></AppGrid>,
          },
        ]}
      ></AppTabList>
      {modalW && modal}
    </section>
  );
};
