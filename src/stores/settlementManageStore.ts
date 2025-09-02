import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface SettlementManageProps {
    disabled?: boolean;
    proposalId?: string;
    list?: () => void;
}

interface SettlementTodoProps {
    id: string;
    disabled: boolean;
    change_type: number;
}


class SettlementManage {
    terminateOrderSettle: SettlementManageProps = {
        disabled: false,
    };

    terminateProposalSettle: SettlementManageProps = {
        disabled: false,
    };

    settlementTodoApply: SettlementTodoProps = {
        id: "",
        disabled: false,
        change_type: 0,
    };
    settlementTodoReview: SettlementTodoProps = {
        id: "",
        disabled: false,
        change_type: 0,
    };


    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "outsourceManageStore",
            properties: [
                "terminateOrderSettle",
                "terminateProposalSettle",
                "settlementTodoApply",
                "settlementTodoReview",
            ],
            storage: window.sessionStorage,
            stringify: true,
        });
    }

    setTerminateOrderSettle = (data: SettlementManageProps) => {
        this.terminateOrderSettle = data;
    };
    setTerminateProposalSettle = (data: SettlementManageProps) => {
        this.terminateProposalSettle = data;
    };

    setSettlementTodoApply = (data: SettlementTodoProps) => {
        this.settlementTodoApply = data;
    };

    setSettlementTodoReview = (data: SettlementTodoProps) => {
        this.settlementTodoReview = data;
    };

}

const settlementManageStore = new SettlementManage();

export default settlementManageStore;
