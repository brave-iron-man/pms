import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface Props {
    disabled?: boolean
    isRedo?: boolean;
    proposal_id?: string;
    // proposal_type?: number;
    // web_operate_type?: number;
}


class ExceptHanding {
    analyzeAbnormalExamine: Props = {
        disabled: true,
    };

    experimentAbnormalExamine: Props = {
        disabled: true,
    };


    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "exceptHandingStore",
            properties: [
                "analyzeAbnormalExamine",
                "experimentAbnormalExamine",
            ],
            storage: window.sessionStorage,
            stringify: true,
        });
    }

    setAnalyzeAbnormalExamine = (data: Props) => {
        this.analyzeAbnormalExamine = data;
    };
    setExperimentAbnormalExamine = (data: Props) => {
        this.experimentAbnormalExamine = data;
    };
}

const ExceptHandingStore = new ExceptHanding();

export default ExceptHandingStore;
