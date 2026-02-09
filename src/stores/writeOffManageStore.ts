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
class WriteOffManageStore {
  reverseWriteOffApplyDetail: ApplyDetailType = {
    ids: [],
    type: "add",
  };

  reverseWriteOffReviewDetail: DetailDataType = {
    ids: [],
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "writeOffManageStore",
      properties: ['reverseWriteOffApplyDetail', 'reverseWriteOffReviewDetail'],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setReverseWriteOffApplyDetail = (data: ApplyDetailType) => {
    this.reverseWriteOffApplyDetail = data;
  };

  setReverseWriteOffReviewDetail = (data: DetailDataType) => {
    this.reverseWriteOffReviewDetail = data;
  };
}

const writeOffManageStore = new WriteOffManageStore();

export default writeOffManageStore;
