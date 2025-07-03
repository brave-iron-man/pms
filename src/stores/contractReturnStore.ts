import { makeAutoObservable, observable } from "mobx";
import {
  makePersistable,
  isHydrated,
  isPersisting,
  clearPersistedStore,
} from "mobx-persist-store";
import React from "react";

class ContractReturnStore {
  contractReturn: React.Key[] = [];

  constructor() {
    makeAutoObservable(this);
  }

  setContractReturn = (contractReturn: React.Key[]) => {
    this.contractReturn = contractReturn;
  };
}
const contractReturnStore = new ContractReturnStore();
export default contractReturnStore;