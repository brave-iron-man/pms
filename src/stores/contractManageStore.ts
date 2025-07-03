import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface DetailDataType {
  ids: string[];
}

class ContractManageStore {
  billApplicationDetail: DetailDataType = {
    ids: [],
  };
  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "contractManageStore",
      properties: ["billApplicationDetail"],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setBillApplicationDetail = (data: DetailDataType) => {
    this.billApplicationDetail = data;
  };
}

const contractManageStore = new ContractManageStore();

export default contractManageStore;
