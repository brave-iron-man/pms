import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface OutsourceProjectProposal {
    disabled?: boolean;
    proposal_type?: number;
    outsourceType?: number;
    web_operate_type?: number;
    ordertaskIds?: string[];
    project_code?: string;
    proposal_id?: string;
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
    outsourceProposalSummary: OutsourceProjectProposal = {
        disabled: true,
    };


    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "outsourceManageStore",
            properties: [
                "outsourceProjectProposal",
                "outsourceDataReturn",
                "outsourceDataReview",
                "outsourceProposalSummary",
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
    setOutsourceProposalSummary = (data: OutsourceProjectProposal) => {
        this.outsourceProposalSummary = data;
    };

}

const outsourceManageStore = new OutsourceManage();

export default outsourceManageStore;
