import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface ProjectProposal {
    disabled?: boolean
    isRedo?: boolean;
    project_code?: string;
    ordertaskIds?: string[]
    storageCodes?: string[]
    proposalId?: string;
    proposalType?: number;
    web_operate_type?: number;
    list?: () => void;
}


class ProposalManage {
    projectProposal: ProjectProposal = {
        disabled: false,
        web_operate_type: 0
    };

    proposalAgency: ProjectProposal = {
        disabled: false,
        web_operate_type: 1
    };


    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "proposalManageStore",
            properties: [
                "projectProposal",
                "proposalAgency",
            ],
            storage: window.sessionStorage,
            stringify: true,
        });
    }

    setProjectProposal = (data: ProjectProposal) => {
        this.projectProposal = data;
    };
    setProposalAgency = (data: ProjectProposal) => {
        this.proposalAgency = data;
    };
}

const ProposalManageStore = new ProposalManage();

export default ProposalManageStore;
