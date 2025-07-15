import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface DetailDataType {
  ids: string[];
}

class CreditManageStore {
  creditAmountApplyDetail: DetailDataType = {
    ids: [],
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "creditManageStore",
      properties: ["creditAmountApplyDetail"],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setCreditAmountApplyDetail = (data: DetailDataType) => {
    this.creditAmountApplyDetail = data;
  };
}

const creditManageStore = new CreditManageStore();

export default creditManageStore;
