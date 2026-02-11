import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface ProjectProposal {
    disabled?: boolean
    isRedo?: boolean;
    isTag?: boolean;
    ordertaskIds?: string[]
    storageCodes?: string[]
    proposal_id?: string;
    project_code?: string;
    proposal_type?: number;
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
    proposalSummary: ProjectProposal = {
        disabled: true,
    };


    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "proposalManageStore",
            properties: [
                "projectProposal",
                "proposalAgency",
                "proposalSummary",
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
    setProposalSummary = (data: ProjectProposal) => {
        this.proposalSummary = data;
    };
}

const ProposalManageStore = new ProposalManage();

export default ProposalManageStore;
