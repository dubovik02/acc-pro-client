import type { TDictionary } from '@/languages/types';

export type TProperties = {
  /*-Параметры текущего ресурса*/
  site: {
    name: string;
    url: string;
    email: string;
    host: string;
  };

  /*-Языковые настройки*/
  lang: {
    // dict: null | TDictionary;
    dict: TDictionary;
  };

  /*-Настройка подключений-*/
  connection: {
    accapi: {
      url: string;
    };
  };

  /*-Настройки сервиса Песoчницы-*/
  sandBox: {
    /*-Grid-*/
    grid: {
      /*-Число строк в гриде-*/
      rowCount: number;
      /*-ширина суммовых граф-*/
      numberColWidth: number;
      /*-Минимальная ширина текстовых граф-*/
      minTextColWidth: number;
      /*-Ширина граф номеров счетов-*/
      accColWidth: number;
      /*-Заполнитель для пустых счетов-*/
      emptyAccountNumber: string;
    };

    autoSaveInterval: number;
  };

  /*-Настройки сервиса поиска-*/
  search: {
    minchar: number;
    maxchar: number;
    maxTopTagsCount: number;
  };
};
