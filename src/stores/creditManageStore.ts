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

class CreditManageStore {
  creditAmountApplyDetail: DetailDataType = {
    ids: [],
    type: "add",
    subNode: "pending",
    node: "apply",
    credit_type: 0,
  };

  creditAmountReviewDetail: DetailDataType = {
    ids: [],
    type: "edit",
    subNode: "pending",
    node: "apply",
    credit_type: 0,
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "creditManageStore",
      properties: ['creditAmountApplyDetail', 'creditAmountReviewDetail'],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setCreditAmountApplyDetail = (data: DetailDataType) => {
    this.creditAmountApplyDetail = data;
  };

  setCreditAmountReviewDetail = (data: DetailDataType) => {
    this.creditAmountReviewDetail = data;
  };
}

const creditManageStore = new CreditManageStore();

export default creditManageStore;
