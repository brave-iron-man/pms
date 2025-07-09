import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";
import React from "react";

interface DetailDataType {
  ids: string[];
}

class ContractManageStore {
  billApplicationDetail: DetailDataType = {
    ids: [],
  };

  contractReturn: React.Key = "";

  constructor() {
    makeAutoObservable(this, {
      contractReturn: observable,
    });
    makePersistable(this, {
      name: "contractManageStore",
      properties: ["billApplicationDetail", "contractReturn"],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setBillApplicationDetail = (data: DetailDataType) => {
    this.billApplicationDetail = data;
  };

  setContractReturn = (contractReturn: React.Key) => {
    this.contractReturn = contractReturn;
  };
}

const contractManageStore = new ContractManageStore();

export default contractManageStore;
