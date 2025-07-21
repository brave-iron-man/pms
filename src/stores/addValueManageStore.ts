import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface AddValueDataActivity {
  // 公用
  type: string; // 从哪个入口进入详情的类型
  title: string; // 标题
  activeKey: string;
  contract_code: string; // 合同号
  // 申请列表和审核列表用到
  id?: string; // 申请单id
  // 申请用到
  contract_id?: string; // 合同id
  sale_man?: string; // 销售
  isAdvance?: boolean;  // false-采购申请单  true-合同

}
class AddValueManageStore {
  addValueDataActivity: AddValueDataActivity = {
    contract_id: '',
    isAdvance: true,
    contract_code: '',
    sale_man: '',
    type: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  addValueDataPreview: AddValueDataActivity = {
    contract_id: '',
    isAdvance: true,
    contract_code: '',
    sale_man: '',
    type: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  addValueDataInvocation: AddValueDataActivity = {
    contract_id: '',
    isAdvance: true,
    contract_code: '',
    sale_man: '',
    type: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  addValueDataDisabled: AddValueDataActivity = {
    contract_id: '',
    isAdvance: true,
    contract_code: '',
    sale_man: '',
    type: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  addValueApply: AddValueDataActivity = {
    contract_id: '',
    isAdvance: true,
    contract_code: '',
    type: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  addValueChangeApply: AddValueDataActivity = {
    contract_id: '',
    isAdvance: true,
    contract_code: '',
    type: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  addValueReview: AddValueDataActivity = {
    contract_code: '',
    type: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  addValueChangeReview: AddValueDataActivity = {
    contract_code: '',
    type: '',
    id: '',
    title: '',
    activeKey: '-1'
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "addValueManageStore",
      properties: [
        "addValueDataActivity",
        "addValueDataPreview",
        "addValueDataInvocation",
        "addValueDataDisabled",
        "addValueApply",
        "addValueChangeApply",
        "addValueReview",
        "addValueChangeReview",
      ],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setAddValueDataActivity = (data: AddValueDataActivity) => {
    this.addValueDataActivity = data;
  };

  setAddValueDataPreview = (data: AddValueDataActivity) => {
    this.addValueDataPreview = data;
  };

  setAddValueDataInvocation = (data: AddValueDataActivity) => {
    this.addValueDataInvocation = data;
  };

  setAddValueDataDisabled = (data: AddValueDataActivity) => {
    this.addValueDataDisabled = data;
  };

  setAddValueApply = (data: AddValueDataActivity) => {
    this.addValueApply = data;
  };

  setAddValueReview = (data: AddValueDataActivity) => {
    this.addValueReview = data;
  };

  setAddValueChangeApply = (data: AddValueDataActivity) => {
    this.addValueChangeApply = data;
  };

  setAddValueChangeReview = (data: AddValueDataActivity) => {
    this.addValueChangeReview = data;
  };
}

const addValueManageStore = new AddValueManageStore();

export default addValueManageStore;
