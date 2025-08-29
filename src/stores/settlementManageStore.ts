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
    };


    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "outsourceManageStore",
            properties: [
                "terminateOrderSettle",
                "terminateProposalSettle",
                "settlementTodo",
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

}

const settlementManageStore = new SettlementManage();

export default settlementManageStore;
