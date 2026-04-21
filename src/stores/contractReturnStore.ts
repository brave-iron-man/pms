import { makeAutoObservable } from "mobx";
import { makePersistable } from "mobx-persist-store";

class ContractReturnStore {
  contract_code: string = "";
  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "contractReturnStore",
      properties: [],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setContractCode(contract_code: string) {
    this.contract_code = contract_code;
  }
}

const contractReturnStore = new ContractReturnStore();

export default contractReturnStore;
