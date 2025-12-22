/// <reference types="vite/client" />

declare type TimeoutHandle = ReturnType<typeof setTimeout>;
declare type IntervalHandle = ReturnType<typeof setInterval>;

interface IRouterModule {
  key?: string;
  label?: React.ReactNode;
  icon?: React.ReactNode;
  path?: string;
  element?: React.ReactNode;
  children?: IRouterModule[];
  hidden?: boolean;
}

type Key = string | number;

type ObjType<T = any> = Record<string, T>;

interface OptionsType {
  label: string;
  value: string;
}

interface TableListType<T = any> {
  count: number;
  result: T[];
  total_size: number;
}

interface ResponseListData<T = any> {
  data: TableListType<T>;
  msg: string | null;
  status: {
    label: string;
    value: number;
  };
}

interface ResponseType {
  data: any;
  msg: string | null;
  status: {
    label: string;
    value: number;
  };
}

interface PageSizeType {
  page?: number;
  size?: number;
}


declare module '@univerjs/*';
declare module 'big.js';
declare module 'x-data-spreadsheet/*';
