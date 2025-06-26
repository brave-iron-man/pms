import { makeAutoObservable } from "mobx";
import { makePersistable } from "mobx-persist-store";
import { parseUrlParams, getItem } from "@/utils/tools";

const urlParams = parseUrlParams(window.location.href);

class UserStore {
  token: string = urlParams?.token || getItem("userStore").token;
  user_name: string = urlParams?.user_name || getItem("userStore").user_name;
  user_id: string = urlParams?.user_id || getItem("userStore").user_id;

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "userStore",
      properties: ["token", "user_name", "user_id"],
      storage: window.sessionStorage,
      stringify: true,
    });
  }
}

const userStore = new UserStore();

export default userStore;
