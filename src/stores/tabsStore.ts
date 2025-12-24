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
  removeTabKeys = (key: string) => {
    if (!this.tabKeys.length) return;
    this.tabKeys = this.tabKeys.filter((item) => item !== key);
    this.activeKey = this.tabKeys.at(-1)!;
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
