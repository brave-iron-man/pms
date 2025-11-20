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

class ContractManageStore {
  billApplicationDetail: BillApplicationType = {
    ids: [],
    type: "create",
  };

  billReviewDetail: DetailDataType = {
    ids: [],
    type: "edit",
  };

  contractReturn: Record<string, string | boolean> = {
    contract_code: "",
    isInitial: true,
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "contractManageStore",
      properties: ["billApplicationDetail", "billReviewDetail"],
      storage: window.sessionStorage,
      stringify: true,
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
}

const contractManageStore = new ContractManageStore();

export default contractManageStore;
