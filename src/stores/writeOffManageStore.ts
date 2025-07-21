import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface DetailDataType {
  ids: string[];
}

class WriteOffManageStore {
  reverseWriteOffApplyDetail: DetailDataType = {
    ids: [],
  };

  reverseWriteOffReviewDetail: DetailDataType = {
    ids: [],
  };

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "writeOffManageStore",
      properties: ["reverseWriteOffApplyDetail"],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setReverseWriteOffApplyDetail = (data: DetailDataType) => {
    this.reverseWriteOffApplyDetail = data;
  };

  setReverseWriteOffReviewDetail = (data: DetailDataType) => {
    this.reverseWriteOffReviewDetail = data;
  };
}

const writeOffManageStore = new WriteOffManageStore();

export default writeOffManageStore;
