import { getDefaultSbGridOptions } from '@/utils/gridUtils';
import { AllCommunityModule } from 'ag-grid-community';
import { AgGridReact, AgGridProvider } from 'ag-grid-react';

import type { TFlowData, TStockData } from '@/utils/types';
import type { ColDef } from 'ag-grid-community';
import type { CSSProperties } from 'react';

const modules = [AllCommunityModule];

export type TAppGridProps = {
  rowData: TStockData[] | TFlowData[];
  columnDefs: ColDef[];
  style?: CSSProperties;
};

export const AppGrid = (props: TAppGridProps): React.JSX.Element => {
  const gridOpt = { ...getDefaultSbGridOptions(props.columnDefs, props.rowData) };

  return (
    <AgGridProvider modules={modules}>
      <div style={props.style}>
        <AgGridReact gridOptions={gridOpt} />
      </div>
    </AgGridProvider>
  );
};
