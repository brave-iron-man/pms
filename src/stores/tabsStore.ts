import { makeAutoObservable } from "mobx";
import { makePersistable } from "mobx-persist-store";

class TabsStore {
  activeKey: string = "mainConsole";
  tabKeys: string[] = ["mainConsole"];

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "tabStore",
      properties: ["activeKey", "tabKeys"],
      storage: window.sessionStorage,
      stringify: true,
    });
  }

  addTabKeys = (key: string) => {
    if (!this.tabKeys.includes(key)) {
      this.tabKeys = [...this.tabKeys, key];
    }
    this.activeKey = key;
  };

  setActiveKey = (key: string) => {
    this.activeKey = key;
  };

  setTabKeys = (data: string[]) => {
    this.tabKeys = data;
  };
}

const tabsStore = new TabsStore();

export default tabsStore;
