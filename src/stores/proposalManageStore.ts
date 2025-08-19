import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface ProjectProposal {
    disabled?: boolean
    isCharge?: boolean;
    isRedo?: boolean;
    project_code?: string;
    ordertaskIds?: string[]
    proposalId?: string;
    list?: () => void;
}


class ProposalManage {
    projectProposal: ProjectProposal = {
        disabled: false,
    };

    proposalAgency: ProjectProposal = {
        disabled: false,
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
