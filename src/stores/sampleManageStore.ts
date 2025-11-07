import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface SampleSettlement {
    orderId?: React.Key[];
    taskId?: string;
    disabled?: boolean
    project_code?: string,
    list?: () => void;
}


class SampleManage {
    sampleSettlement: SampleSettlement = {

    };



    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "sampleManageStore",
            properties: [
                "sampleSettlement",
            ],
            storage: window.sessionStorage,
            stringify: true,
        });
    }

    setSampleSettlement = (data: SampleSettlement) => {
        this.sampleSettlement = data;
    };
}

const sampleManageStore = new SampleManage();

export default sampleManageStore;
