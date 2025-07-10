import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface DetailDataType {
  ids: string[];
}
class ContractManageStore {
  billApplicationDetail: DetailDataType = {
    ids: [],
  };

  billReviewDetail: DetailDataType = {
    ids: [],
  };

  contractReturn: Record<string, string | boolean> = {
    contract_code: "",
    isInitial: true,
  };

  constructor() {
    makeAutoObservable(this, {
      contractReturn: observable,
    });
    makePersistable(this, {
      name: "contractManageStore",
      properties: [
        "billApplicationDetail",
        "contractReturn",
        "billReviewDetail",
      ],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setBillApplicationDetail = (data: DetailDataType) => {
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
