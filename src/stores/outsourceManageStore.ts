import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface OutsourceProjectProposal {
    disabled?: boolean;
    proposalType?: number;
    web_operate_type?: number;
    ordertaskIds?: string[];
    project_code?: string;
    proposalId?: string;
    list?: () => void;
}


class OutsourceManage {
    outsourceProjectProposal: OutsourceProjectProposal = {
        disabled: false,
    };
    outsourceDataReturn: OutsourceProjectProposal = {
        disabled: false,
    };
    outsourceDataReview: OutsourceProjectProposal = {
        disabled: false,
    };


    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "outsourceManageStore",
            properties: [
                "outsourceProjectProposal",
                "outsourceDataReturn",
                "outsourceDataReview",
            ],
            storage: window.sessionStorage,
            stringify: true,
        });
    }

    setOutsourceProjectProposal = (data: OutsourceProjectProposal) => {
        this.outsourceProjectProposal = data;
    };
    setOutsourceDataReturn = (data: OutsourceProjectProposal) => {
        this.outsourceDataReturn = data;
    };
    setOutsourceDataReview = (data: OutsourceProjectProposal) => {
        this.outsourceDataReview = data;
    };

}

const outsourceManageStore = new OutsourceManage();

export default outsourceManageStore;
