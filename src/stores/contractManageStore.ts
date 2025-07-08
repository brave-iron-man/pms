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

  contractReturn: Record<string, string | boolean> = {
    contract_code: "",
    isInitial: true,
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

  setContractReturn = (contractReturn: Record<string, string | boolean>) => {
    this.contractReturn = contractReturn;
  };
}

const contractManageStore = new ContractManageStore();

export default contractManageStore;
