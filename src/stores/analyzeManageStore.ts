import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface AnalyzeManageProps {
    disabled?: boolean;
    proposalId?: string;
    list?: () => void;
}


class AnalyzeManage {
    analyzeTodoList: AnalyzeManageProps = {
        disabled: false,
    };


    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "analyzeManageStore",
            properties: [
                "analyzeTodoList",
            ],
            storage: window.sessionStorage,
            stringify: true,
        });
    }

    setAnalyzeTodoList = (data: AnalyzeManageProps) => {
        this.analyzeTodoList = data;
    };
}

const analyzeManageStore = new AnalyzeManage();

export default analyzeManageStore;
