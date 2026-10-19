export type TModalProps = {
  caption?: string;
  onCloseEvent?: () => void;
  content?: React.ReactNode;
  data?: object;
  isContainerSlim?: boolean;
};

export type TModalOverlayProps = {
  onCloseEvent?: () => void;
  content?: React.ReactNode;
};

export type TStockData = {
  accNumb: string;
  debStock: number;
  crStock: number;
  notes: string;
};

export type TFlowData = {
  operationDesc: string;
  debAccNumb: string;
  crAccNumb: string;
  summ: number;
  notes: string;
};
