import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface SettlementManageProps {
    disabled?: boolean;
    proposalId?: string;
    list?: () => void;
}

interface SettlementTodoProps {
    ids: string[];
    disabled: boolean;
    change_type: number;
    list?: () => void;
}

interface SettlementTodoApplyProps {
    id: string;
    disabled: boolean;
    change_type: number;
    list?: () => void;
}


class SettlementManage {
    terminateOrderSettle: SettlementManageProps = {
        disabled: false,
    };

    terminateProposalSettle: SettlementManageProps = {
        disabled: false,
    };

    settlementTodo: SettlementTodoProps = {
        ids: [],
        disabled: false,
        change_type: 0,
    };

    settlementTodoApply: SettlementTodoApplyProps = {
        id: "",
        disabled: false,
        change_type: 0,
    };
    settlementTodoReview: SettlementTodoApplyProps = {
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
                "settlementTodo",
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

    setSettlementTodo = (data: SettlementTodoProps) => {
        this.settlementTodo = data;
    };
    setSettlementTodoApply = (data: SettlementTodoApplyProps) => {
        this.settlementTodoApply = data;
    };

    setSettlementTodoReview = (data: SettlementTodoApplyProps) => {
        this.settlementTodoReview = data;
    };

}

const settlementManageStore = new SettlementManage();

export default settlementManageStore;
