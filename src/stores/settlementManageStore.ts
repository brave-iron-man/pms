import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface SettlementManageProps {
    ordertaskIds?: string[];
    storageCodes?: string[];
    project_code?: string;
    disabled?: boolean;
    isRedo?: boolean;
    proposal_id?: string;
    isOutsource?: boolean;
    proposal_type?: number;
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
        proposal_id: '',
    };

    terminateProposalSettle: SettlementManageProps = {
        disabled: false,
        proposal_id: '',
    };

    settlementTodo: SettlementTodoProps = {
        ids: [],
        disabled: false,
    };

    settlementTodoProposal: SettlementManageProps = {
        disabled: true,
        proposal_id: '',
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

    settlementOrderSummary: SettlementManageProps = {
        disabled: true,
        proposal_id: '',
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
                "settlementTodoProposal",
                "settlementOrderSummary",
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

    setSettlementTodoProposal = (data: SettlementManageProps) => {
        this.settlementTodoProposal = data;
    };

    setSettlementChangeApply = (data: SettlementChangeApplyProps) => {
        this.settlementChangeApply = data;
    };

    setSettlementChangeReview = (data: SettlementChangeApplyProps) => {
        this.settlementChangeReview = data;
    };

    setSettlementOrderSummary = (data: SettlementManageProps) => {
        this.settlementOrderSummary = data;
    };

}

const settlementManageStore = new SettlementManage();

export default settlementManageStore;
