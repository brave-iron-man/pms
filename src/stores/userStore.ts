import { makeAutoObservable } from "mobx";
import { makePersistable } from "mobx-persist-store";
import { parseUrlParams, getItem } from "@/utils/tools";

const urlParams = JSON.parse(parseUrlParams(window.location.href)?.userStore || '{}');

class UserStore {
  permissions: string[] = urlParams?.permissions || getItem("userStore")?.permissions || [];
  deptList: ObjType[] = urlParams?.deptList || getItem("userStore")?.deptList || [];
  postList: ObjType[] = urlParams?.postList || getItem("userStore")?.postList || [];
  roleList: ObjType[] = urlParams?.roleList || getItem("userStore")?.roleList || [];
  userInfo: ObjType = urlParams?.userInfo || getItem("userStore")?.userInfo || {};
  token: string = urlParams?.token || getItem("userStore")?.token;
  isAdmin: boolean = JSON.parse(urlParams?.isAdmin || getItem("userStore")?.isAdmin || false);

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: "userStore",
      properties: ["permissions", "deptList", "postList", "roleList", "userInfo", "token", "isAdmin"],
      storage: window.sessionStorage,
      stringify: true,
    })
      .then(res => {
        // 排除结算单确认页面
        if (!Object.keys(this.userInfo).length && !window.location.pathname.startsWith('/pms/settlementConfirmation')) {
          if (import.meta.env.MODE === "development") {
            location.href = 'http://localhost:3000/centre/login';
          } else {
            location.href = `${location.origin}/centre/login`;
          }
        }
      });
  }

}

const userStore = new UserStore();

export default userStore;
