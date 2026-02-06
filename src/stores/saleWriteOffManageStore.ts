import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface DetailDataType {
  ids: string[];
  workflow_node?: number; // 工作节点
  removeChange?: () => void;
  list?: () => void;
}

interface ApplyDetailType {
  ids: string[];
  type: "add" | "edit" | "view";
  workflow_node?: number; // 工作节点
}
class SaleWriteOffManageStore {
  saleReverseWriteOffApplyDetail: ApplyDetailType = {
    ids: [],
    type: "add",
  };

  saleReverseWriteOffReviewDetail: DetailDataType = {
    ids: [],
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "saleWriteOffManageStore",
      properties: ['saleReverseWriteOffApplyDetail', 'saleReverseWriteOffReviewDetail'],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setSaleReverseWriteOffApplyDetail = (data: ApplyDetailType) => {
    this.saleReverseWriteOffApplyDetail = data;
  };

  setSaleReverseWriteOffReviewDetail = (data: DetailDataType) => {
    this.saleReverseWriteOffReviewDetail = data;
  };
}

const saleWriteOffManageStore = new SaleWriteOffManageStore();

export default saleWriteOffManageStore;
