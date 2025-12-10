import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface DetailDataType {
  ids: string[];
  type: "view" | "edit";
}

interface BillApplicationType {
  ids: string[];
  type: "create" | "view" | "edit";
  listData?: ObjType[];
}

interface ContractDetailType {
  id: string;
  contract_code: string;
  title?: string;
  activeKey?: string;
  selectedRows?: ObjType[];
  list?: () => void;
}

class ContractManageStore {
  billApplicationDetail: BillApplicationType = {
    ids: [],
    type: "create"
  };

  billReviewDetail: DetailDataType = {
    ids: [],
    type: "edit"
  };

  contractReturn: Record<string, string | boolean> = {
    contract_code: "",
    isInitial: true
  };

  contractDetail: ContractDetailType = {
    id: "",
    contract_code: '',
  };

  contractReturnDetail: ContractDetailType = {
    id: "",
    contract_code: '',
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "contractManageStore",
      properties: ["billApplicationDetail", "billReviewDetail", "contractDetail", "contractReturnDetail"],
      storage: window.sessionStorage,
      stringify: true
    });
  }

  setBillApplicationDetail = (data: BillApplicationType) => {
    this.billApplicationDetail = data;
  };

  setBillReviewDetail = (data: DetailDataType) => {
    this.billReviewDetail = data;
  };

  setContractReturn = (contractReturn: Record<string, string | boolean>) => {
    this.contractReturn = contractReturn;
  };

  setContractDetail = (contractDetail: ContractDetailType) => {
    this.contractDetail = contractDetail;
  };

  setContractReturnDetail = (contractReturnDetail: ContractDetailType) => {
    this.contractReturnDetail = contractReturnDetail;
  };
}

const contractManageStore = new ContractManageStore();

export default contractManageStore;
