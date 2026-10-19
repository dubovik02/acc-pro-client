import { Properties } from '@/properties/Properties';

import type { TFlowData, TStockData } from './types';
import type { TAppGridProps } from '@/components/app-sb-grid/app-grid';
import type {
  ColDef,
  GridOptions,
  ITooltipParams,
  ValueFormatterParams,
} from 'ag-grid-community';

/**
 * Всплывающая подсказка (колл-бэк)
 */
// const toolTipValueGetter = (params: Record<string, any>): string => {
const toolTipValueGetter = (params: ITooltipParams): string => {
  return (params.value as string) == null || (params.value as string) === ''
    ? '-'
    : (params.value as string);
};

export const getDefaultSbGridOptions = (
  columnDefs: ColDef[],
  rowData: TStockData[] | TFlowData[]
): GridOptions => {
  return {
    columnDefs: columnDefs,
    rowData: rowData,
    rowDragManaged: true,
    animateRows: true,
    undoRedoCellEditing: true,
    undoRedoCellEditingLimit: 20,
    rowSelection: 'single',
  };
};

export const defaultFlowGridProps: TAppGridProps = {
  rowData: fillFlowCells(),
  columnDefs: [
    {
      headerName: '#',
      colId: 'rowNum',
      valueGetter: 'node.id',
      width: 30,
      pinned: 'left',
    },

    {
      // headerName: Properties.lang.dict?.sandbox.grids.flowNote,
      headerValueGetter: (): string => {
        return Properties.lang.dict?.sandbox.grids.flowNote
          ? Properties.lang.dict?.sandbox.grids.flowNote
          : 'operationDesc';
      },
      field: 'operationDesc',
      colId: 'operationDesc',
      resizable: true,
      editable: true,
      rowDrag: true,
      tooltipValueGetter: toolTipValueGetter,
      minWidth: Properties.sandBox.grid.minTextColWidth,
      /*wrapText: true, autoHeight: true,*/
    },

    {
      // headerName: Properties.lang.dict?.sandbox.grids.accDebit,
      headerValueGetter: (): string => {
        return Properties.lang.dict?.sandbox.grids.accDebit
          ? Properties.lang.dict?.sandbox.grids.accDebit
          : 'debet';
      },
      field: 'debet',
      colId: 'debet',
      resizable: true,
      editable: true,
      minWidth: Properties.sandBox.grid.accColWidth,
    },

    {
      // headerName: Properties.lang.dict?.sandbox.grids.accCredit,
      headerValueGetter: (): string => {
        return Properties.lang.dict?.sandbox.grids.accCredit
          ? Properties.lang.dict?.sandbox.grids.accCredit
          : 'credit';
      },
      field: 'credit',
      colId: 'credit',
      resizable: true,
      editable: true,
      minWidth: Properties.sandBox.grid.accColWidth,
    },

    {
      // headerName: Properties.lang.dict?.sandbox.grids.summ,
      headerValueGetter: (): string => {
        return Properties.lang.dict?.sandbox.grids.summ
          ? Properties.lang.dict?.sandbox.grids.summ
          : 'summ';
      },
      field: 'summ',
      colId: 'summ',
      resizable: true,
      editable: true,
      valueFormatter: currencyFormatter,
      minWidth: Properties.sandBox.grid.numberColWidth,
    },

    {
      // headerName: Properties.lang.dict?.sandbox.grids.note,
      headerValueGetter: (): string => {
        return Properties.lang.dict?.sandbox.grids.note
          ? Properties.lang.dict?.sandbox.grids.note
          : 'note';
      },
      field: 'note',
      colId: 'note',
      resizable: true,
      editable: true,
      tooltipValueGetter: toolTipValueGetter,
      minWidth: Properties.sandBox.grid.minTextColWidth,
      flex: 1,
      /*wrapText: true, autoHeight: true,*/
    },
  ],
  style: { height: 500 },
};

export const defaultStockGridProps: TAppGridProps = {
  rowData: fillStockCells(),
  columnDefs: [
    {
      headerName: '#',
      colId: 'rowNum',
      valueGetter: 'node.id',
      width: 30,
      pinned: 'left',
    },

    {
      // headerName: Properties.lang.dict?.sandbox.grids.account,
      headerValueGetter: (): string => {
        return Properties.lang.dict?.sandbox.grids.account
          ? Properties.lang.dict?.sandbox.grids.account
          : 'accountNumber';
      },
      field: 'accountNumber',
      colId: 'accountNumber',
      resizable: true,
      editable: true,
      rowDrag: true,
      minWidth: Properties.sandBox.grid.accColWidth,
    },

    {
      // headerName: Properties.lang.dict?.sandbox.grids.debitStock,
      headerValueGetter: (): string => {
        return Properties.lang.dict?.sandbox.grids.debitStock
          ? Properties.lang.dict?.sandbox.grids.debitStock
          : 'debet';
      },
      field: 'debet',
      colId: 'debet',
      resizable: true,
      editable: true,
      valueFormatter: currencyFormatter,
      minWidth: Properties.sandBox.grid.numberColWidth,
    },

    {
      // headerName: Properties.lang.dict?.sandbox.grids.creditStock,
      headerValueGetter: (): string => {
        return Properties.lang.dict?.sandbox.grids.creditStock
          ? Properties.lang.dict?.sandbox.grids.creditStock
          : 'credit';
      },
      field: 'credit',
      colId: 'credit',
      resizable: true,
      editable: true,
      valueFormatter: currencyFormatter,
      minWidth: Properties.sandBox.grid.numberColWidth,
    },

    {
      // headerName: Properties.lang.dict?.sandbox.grids.note,
      headerValueGetter: (): string => {
        return Properties.lang.dict?.sandbox.grids.note
          ? Properties.lang.dict?.sandbox.grids.note
          : 'note';
      },
      field: 'note',
      colId: 'note',
      resizable: true,
      editable: true,
      tooltipValueGetter: toolTipValueGetter,
      minWidth: Properties.sandBox.grid.minTextColWidth,
      flex: 1,
      /*wrapText: true, autoHeight: true,*/
    },
  ],
  style: { height: 500 },
};

// function fillCells() {
//   const rowData = [];
//   for (let i = 0; i < Properties.sandBox.grid.rowCount - 1; i++) {
//     rowData.push({});
//   }
//   return rowData;
// }

function fillFlowCells(): TFlowData[] {
  const rowData: TFlowData[] = new Array<TFlowData>();
  for (let i = 0; i < Properties.sandBox.grid.rowCount - 1; i++) {
    rowData.push({
      operationDesc: '',
      debAccNumb: '',
      crAccNumb: '',
      summ: 0,
      notes: '',
    });
  }
  return rowData;
}

function fillStockCells(): TStockData[] {
  const rowData = new Array<TStockData>();
  for (let i = 0; i < Properties.sandBox.grid.rowCount - 1; i++) {
    rowData.push({
      accNumb: '',
      debStock: 0,
      crStock: 0,
      notes: '',
    });
  }
  return rowData;
}

/**
 * Форматирует значение ячейки в число
 * @param {Object} params
 */
//function currencyFormatter(params: Record<string, any>): string {
function currencyFormatter(params: ValueFormatterParams): string {
  const valueNumb: number = Number.parseFloat(params.value as string);
  if (!valueNumb) {
    return '';
  }
  const stringNumb: string = new Intl.NumberFormat(/*"ru"*/ navigator.language, {
    style: 'decimal',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(valueNumb);
  return stringNumb;
}

// проверяет, являются ли все объекты массива пустыми
// export function isNotEmptyObj(obj: Record<string, any>): boolean {
//   for (const key of Object.keys(obj)) {
//     if (obj[key]) {
//       return true;
//     }
//   }
//   return false;
// }
