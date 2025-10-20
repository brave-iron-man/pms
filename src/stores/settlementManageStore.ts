import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface SettlementManageProps {
    ordertaskIds?: string[];
    storageCodes?: string[];
    project_code?: string;
    disabled?: boolean;
    proposalId?: string;
    web_operate_type?: number;
    list?: () => void;
}

interface SettlementTodoProps {
    ids: string[];
    disabled: boolean;
    list?: () => void;
}

interface SettlementChangeApplyProps {
    id: string;
    disabled: boolean;
    change_type: number;
    list?: () => void;
}


class SettlementManage {
    terminateOrderSettle: SettlementManageProps = {
        disabled: false,
        ordertaskIds: [],
        storageCodes: [],
        project_code: '',
        proposalId: '',
    };

    terminateProposalSettle: SettlementManageProps = {
        disabled: false,
        proposalId: '',
    };

    settlementTodo: SettlementTodoProps = {
        ids: [],
        disabled: false,
    };

    settlementChangeApply: SettlementChangeApplyProps = {
        id: "",
        disabled: false,
        change_type: 0,
    };
    settlementChangeReview: SettlementChangeApplyProps = {
        id: "",
        disabled: false,
        change_type: 0,
    };


    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "settlementManageStore",
            properties: [
                "terminateOrderSettle",
                "terminateProposalSettle",
                "settlementTodo",
                "settlementChangeApply",
                "settlementChangeReview",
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
    setSettlementChangeApply = (data: SettlementChangeApplyProps) => {
        this.settlementChangeApply = data;
    };

    setSettlementChangeReview = (data: SettlementChangeApplyProps) => {
        this.settlementChangeReview = data;
    };

}

const settlementManageStore = new SettlementManage();

export default settlementManageStore;
