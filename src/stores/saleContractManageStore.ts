import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface ContractType {
  ids?: string[];
  contract_code: string;
  workflow_node?: number; // 流程节点
  code?: string; // 权限码
  isShowButton?: boolean; // 是否工作流按钮
  removeChange?: () => void;
  list?: () => void;
}

class SaleContractManageStore {

  saleContractDetail: ContractType = {
    ids: [],
    contract_code: '',
  };

  saleContractReturnDetail: ContractType = {
    ids: [],
    contract_code: '',
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "saleContractManageStore",
      properties: ["saleContractDetail", "saleContractReturnDetail"],
      storage: window.sessionStorage,
      stringify: true
    });
  }

  setSaleContractDetail = (data: ContractType) => {
    this.saleContractDetail = data;
  };

  setSaleContractReturnDetail = (data: ContractType) => {
    this.saleContractReturnDetail = data;
  };
}

const saleContractManageStore = new SaleContractManageStore();

export default saleContractManageStore;
