import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface DetailDataType {
  ids: string[];
}

interface BillApplicationDetail {
  ids: string[];
  listData: ObjType[];
}
class ContractManageStore {
  billApplicationDetail: BillApplicationDetail = {
    ids: [],
    listData: [],
  };

  billReviewDetail: DetailDataType = {
    ids: [],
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

  setBillApplicationDetail = (data: BillApplicationDetail) => {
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
