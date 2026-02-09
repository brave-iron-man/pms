import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface AddValueDataActivity {
  // 公用
  page: string; // 从哪个入口进入详情的类型
  title: string; // 标题
  activeKey: string;
  subActiveKey?: string;
  contract_code?: string; // 合同号
  // 申请列表和审核列表用到
  id?: string; // 申请单id
  // 申请用到
  contract_id?: string; // 合同id
  sale_man?: string; // 销售
  sub_type?: number; //0：提前启用；1：启用；
  list?: () => void;
  workflow_node?: number; // 工作流节点
}
class AddValueManageStore {
  saleAddValueDataActivity: AddValueDataActivity = {
    contract_id: '',
    contract_code: '',
    sale_man: '',
    page: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  saleAddValueDataPreviewAdvanceEnable: AddValueDataActivity = {
    contract_id: '',
    contract_code: '',
    sale_man: '',
    page: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  saleAddValueDataPreviewEnable: AddValueDataActivity = {
    contract_id: '',
    contract_code: '',
    sale_man: '',
    page: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  saleAddValueDataInvocation: AddValueDataActivity = {
    contract_id: '',
    contract_code: '',
    sale_man: '',
    page: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  saleAddValueApply: AddValueDataActivity = {
    contract_id: '',
    contract_code: '',
    page: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  saleAddValueChangeApply: AddValueDataActivity = {
    contract_id: '',
    contract_code: '',
    page: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  saleAddValueReview: AddValueDataActivity = {
    contract_code: '',
    page: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  saleAddValueChangeReview: AddValueDataActivity = {
    contract_code: '',
    page: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "saleAddValueManageStore",
      properties: [
        "saleAddValueDataActivity",
        "saleAddValueDataPreviewAdvanceEnable",
        "saleAddValueDataPreviewEnable",
        "saleAddValueDataInvocation",
        "saleAddValueApply",
        "saleAddValueChangeApply",
        "saleAddValueReview",
        "saleAddValueChangeReview",
      ],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setSaleAddValueDataActivity = (data: AddValueDataActivity) => {
    this.saleAddValueDataActivity = data;
  };

  setSaleAddValueDataPreviewAdvanceEnable = (data: AddValueDataActivity) => {
    this.saleAddValueDataPreviewAdvanceEnable = data;
  };
  setSaleAddValueDataPreviewEnable = (data: AddValueDataActivity) => {
    this.saleAddValueDataPreviewEnable = data;
  };

  setSaleAddValueDataInvocation = (data: AddValueDataActivity) => {
    this.saleAddValueDataInvocation = data;
  };

  setSaleAddValueApply = (data: AddValueDataActivity) => {
    this.saleAddValueApply = data;
  };

  setSaleAddValueReview = (data: AddValueDataActivity) => {
    this.saleAddValueReview = data;
  };

  setSaleAddValueChangeApply = (data: AddValueDataActivity) => {
    this.saleAddValueChangeApply = data;
  };

  setSaleAddValueChangeReview = (data: AddValueDataActivity) => {
    this.saleAddValueChangeReview = data;
  };
}

const addValueManageStore = new AddValueManageStore();

export default addValueManageStore;
