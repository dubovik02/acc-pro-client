import { rusDict } from '@/languages/rus';

import type { TProperties } from './types';

export const Properties: TProperties = {
  /*-Параметры текущего ресурса*/
  site: {
    name: 'Debit-credit.tech',
    url: 'www.debit-credit.tech',
    email: 'info@debit-credit.tech',
    host: new URL(document.location.href).host,
  },

  /*-Языковые настройки*/
  lang: {
    dict: rusDict,
  },

  /*-Настройка подключений-*/
  connection: {
    accapi: {
      url: 'http://localhost:3000',
      // url: 'https://api.debit-credit.tech',
    },
  },

  /*-Настройки сервиса Песoчницы-*/
  sandBox: {
    /*-Grid-*/
    grid: {
      /*-Число строк в гриде-*/
      rowCount: 21,
      /*-ширина суммовых граф-*/
      numberColWidth: 100,
      /*-Минимальная ширина текстовых граф-*/
      minTextColWidth: 300,
      /*-Ширина граф номеров счетов-*/
      accColWidth: 200,
      /*-Заполнитель для пустых счетов-*/
      emptyAccountNumber: '?????',
    },

    autoSaveInterval: 20 * 60 * 1000,
  },

  /*-Настройки сервиса поиска-*/
  search: {
    minchar: 3,
    maxchar: 100,
    maxTopTagsCount: 5,
  },
};
