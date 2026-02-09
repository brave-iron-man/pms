import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface DetailDataType {
  ids: string[];
  type: "add" | "edit" | "view";
  subNode: "pending" | "processed";
  node?: "apply" | "approval";
  credit_type: 0 | 1 | 2;
  tab?: 1 | 2;
  workflow_node?: number; // 工作节点
  list?: () => void;
  removeChange?: () => void;
}

class SaleCreditManageStore {
  saleCreditAmountApplyDetail: DetailDataType = {
    ids: [],
    type: "add",
    subNode: "pending",
    node: "apply",
    credit_type: 0,
  };

  saleCreditAmountReviewDetail: DetailDataType = {
    ids: [],
    type: "edit",
    subNode: "pending",
    node: "apply",
    credit_type: 0,
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "saleCreditManageStore",
      properties: ['saleCreditAmountApplyDetail', 'saleCreditAmountReviewDetail'],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setSaleCreditAmountApplyDetail = (data: DetailDataType) => {
    this.saleCreditAmountApplyDetail = data;
  };

  setSaleCreditAmountReviewDetail = (data: DetailDataType) => {
    this.saleCreditAmountReviewDetail = data;
  };
}

const saleCreditManageStore = new SaleCreditManageStore();

export default saleCreditManageStore;
