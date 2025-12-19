import { FormInstance } from "antd/lib";

export interface IProps {
  groupOptions: OptionsType[];
  compareFields: ObjType;
  form: FormInstance;
  formList: FormListType;
  setFormList: (value: FormListType) => void;
}

export interface FormItem {
  label: string;
  name: string;
  value?: string;
}

export interface FormListType {
  father?: FormItem[];
  son?: FormItem[];
  wildFather?: FormItem[];
  mutationFather?: FormItem[];
  wildSon?: FormItem[];
  mutationSon?: FormItem[];
}

export const mutOptions = [
  {
    label: "野生型亲本",
    value: "wildFather",
  },
  {
    label: "突变型亲本",
    value: "mutationFather",
  },
  {
    label: "野生型子代",
    value: "wildSon",
  },
  {
    label: "突变型子代",
    value: "mutationSon",
  },
];

export const qtlOptions = [
  {
    label: "亲本",
    value: "father",
  },
  {
    label: "子代",
    value: "son",
  },
];

export const initQtlData = {
  father: [
    {
      label: "亲本1",
      name: "father1",
    },
    {
      label: "亲本2",
      name: "father2",
    },
  ],
  son: [
    {
      label: "子代1",
      name: "son1",
    },
    {
      label: "子代2",
      name: "son2",
    },
  ],
};

export const initMutData = {
  wildFather: [
    {
      label: "野生型亲本1",
      name: "wildFather1",
    },
  ],
  wildSon: [
    {
      label: "野生型子代1",
      name: "wildSon1",
    },
  ],
  mutationFather: [
    {
      label: "突变型亲本1",
      name: "mutationFather1",
    },
  ],
  mutationSon: [
    {
      label: "突变型子代1",
      name: "mutationSon1",
    },
  ],
};
