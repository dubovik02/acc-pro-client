export type TDictionary = {
  meta: {
    displayLang: string;
  };
  // Свойства страницы
  page: {
    baseTitle: string;
    baseDescription: string;
    searchTitle: string;
    searchDescription: string;
  };

  // общие
  general: {
    copy: string;
    or: string;
    document: string;
  };

  // заголовок
  header: {
    mainTitle: string;
    searchTitle: string;
    sandBoxTitle: string;
    login: string;
    logout: string;
  };

  // главная страница
  main: {
    briefTitle: string;
    briefSubTitle: string;
    buttonFind: string;
    libraryTitle: string;
    librarySearch: string;
    libraryText: string;
    librarySuggest: string;
    librarySuggestText: string;
    libraryShare: string;
    libraryShareText: string;

    accountTitle: string;
    accountP1: string;
    accountP2: string;
    accountP3: string;
    accountP4: string;
    accountP5: string;
    accountP6: string;
    accountP7: string;

    doubleEntryTitle: string;
    doubleEntryP1: string;
    doubleEntryP2: string;
    doubleEntryP3: string;
    doubleEntryP4: string;
    doubleEntryP5: string;
  };

  // поиск
  search: {
    searchTitle: string;
    searchSubTitle: string;
    noSearchResult: string;
    inputSearchObject: string;
    searchIn: string;
    searchDocument: string;
    searchName: string;
    searchDescription: string;
    searchHashTags: string;
    buttonFind: string;
  };

  // панель результатов поиска
  searchPanel: {
    results: string;
    found: string;
    byquery: string;
    additional: string;
    hide: string;
  };

  // описание полей тетради
  notebook: {
    id: string;
    notebook: string;
    create: string;
    name: string;
    hashtags: string;
    description: string;
    share: string;
    unshare: string;
    noname: string;
    myNotebook: string;
    myDescription: string;
    myTags: string;
    refresh: string;
  };

  // песочница
  sandbox: {
    menu: {
      new: string;
      open: string;
      save: string;
      saveCopy: string;
      print: string;
      props: string;
      share: string;
      unshare: string;
      calc: string;
      calcIncome: string;
      calcOutcome: string;
      refresh: string;
      like: string;
      view: string;
    };

    grids: {
      incomeTitle: string;
      flowTitle: string;
      outcomeTitle: string;
      account: string;
      debitStock: string;
      creditStock: string;
      accDebit: string;
      accCredit: string;
      summ: string;
      flowNote: string;
      note: string;
      contextMenu: {
        addRowUp: string;
        addRowDown: string;
        removeRow: string;
        markSameValues: string;
      };
    };
  };

  notfound: {
    title: string;
    subtitle: string;
    linkCaption: string;
  };

  internalError: {
    title: string;
    subtitle: string;
    linkCaption: string;
  };

  // диалоги
  dialogs: {
    searchWordLimit: string;
    hashTagsError: string;
    enterSearchQuery: string;
    waitPlease: string;
    close: string;
    copy: string;
    yes: string;
    no: string;
    confirm: string;
    saveOrNo: string;
  };

  // попапы
  popups: {
    signinTitle: string;
    signupTitle: string;
    restorePassTitle: string;
    notebookPropTitle: string;
    selectNotebookTitle: string;

    email: string;
    enterEmail: string;
    enterRegEmail: string;

    password: string;
    enterPassword: string;
    newPassword: string;
    enterNewPassword: string;
    changePassword: string;
    forgotPassword: string;
    restorePassword: string;
    repeatPassword: string;

    name: string;
    enterName: string;

    signUp: string;
    signIn: string;

    restore: string;
    open: string;
    inputValue: string;
    apply: string;
    notebookDescNote: string;
    tagsNote: string;
    inProgress: string;
    copied: string;
  };

  // ошибки
  errors: {
    error: string;
    code: string;
    copyToBufferError: string;
    SizeErrMessage: string;
    MissingErrMessage: string;
    LinkErrMessage: string;
    EmailErrMessage: string;
    PasswordLengthErrMessage: string;
    AllowLettersMessage: string;
    AllowTagsMessage: string;
    saveNotebook: string;
    notebookNotFound: string;
    notebookNotSelected: string;
  };

  // сообщения
  promts: {
    sendRestorePass: string;
    newPassChanged: string;
    notebookLink: string;
  };

  // печать
  print: {
    dateOfPrint: string;
  };

  // картинки
  pictures: {
    account: string;
    flows: string;
  };
};
