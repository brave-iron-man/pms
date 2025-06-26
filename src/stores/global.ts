import { makeAutoObservable } from "mobx";
import {
  makePersistable,
  isHydrated,
  isPersisting,
  clearPersistedStore,
} from "mobx-persist-store";

class GlobalStore {
  selectedKeys: string[] = [""];
  openKeys: string[] = [""];

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "globalStore",
      properties: ["selectedKeys", "openKeys"],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  setSelectKeys = (keys: string[]) => {
    this.selectedKeys = keys;
  };

  setOpenKeys = (keys: string[]) => {
    this.openKeys = keys;
  };

  // 判断get是否计算完成的状态
  get isHydrated() {
    return isHydrated(this);
  }

  // 判断数据是否被持久化
  get isPersisting() {
    return isPersisting(this);
  }

  // 清空缓存
  clearStoredDate = async () => {
    await clearPersistedStore(this);
  };
}

const globalStore = new GlobalStore();

export default globalStore;
