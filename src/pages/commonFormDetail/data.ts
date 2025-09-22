export const headerStyle: ObjType = { position: 'sticky', top: 0, zIndex: 9, boxShadow: '0 24px 0px #f5f5f5' };
export const collapseStyle = { marginBottom: 24 };


export const contractData: ObjType[] = [
    {
        label: '合同编号',
        name: 'contract_code',
        props: {
            placeholder: '请输入合同编号'
        }
    },
    {
        label: '合同名称',
        name: 'contract_name',
        props: {
            placeholder: '请输入合同名称'
        }
    },
    {
        label: '客户单位',
        name: 'customer_name',
        props: {
            placeholder: '请输入客户单位'
        }
    },
    {
        label: '客户姓名',
        name: 'contact_name',
        props: {
            placeholder: '请输入客户姓名'
        }
    },
    {
        label: '销售姓名',
        name: 'sale_man',
        props: {
            placeholder: '请输入销售姓名'
        }
    },
    {
        label: '乙方单位',
        name: 'part_b_company',
        props: {
            placeholder: '请输入乙方单位'
        }
    },
    {
        label: '客户级别',
        name: 'customer_level',
        props: {
            placeholder: '请输入客户级别'
        }
    },
    {
        label: '合同金额 ',
        name: 'total_amount',
        props: {
            placeholder: '请输入合同金额 '
        }
    },
    {
        label: '总收款金额',
        name: 'total_collected_amount',
        props: {
            placeholder: '请输入总收款金额'
        }
    },
    {
        label: '已开题金额',
        name: 'proposaled_amount',
        props: {
            placeholder: '请输入已开题金额'
        }
    },
    {
        label: '可开题金额',
        name: 'open_proposal_amount',
        props: {
            placeholder: '请输入可开题金额'
        }
    },
];

export const subProjectData: ObjType[] = [
    {
        label: '子项目编号',
        name: 'project_code',
        props: {
            placeholder: '请输入子项目编号'
        }
    },
    {
        label: '产品名称',
        name: 'product_name',
        props: {
            placeholder: '请输入产品名称'
        }
    },
    {
        label: '实验平台',
        name: 'seq_machine',
        props: {
            placeholder: '请输入实验平台'
        }
    },
    {
        label: '测序策略',
        name: 'seq_type',
        props: {
            placeholder: '请输入测序策略'
        }
    },
    {
        label: '样本数量',
        name: 'sample_num',
        props: {
            placeholder: '请输入样本数量'
        }
    },
    {
        label: '样本单价',
        name: 'price',
        props: {
            placeholder: '请输入样本单价'
        }
    },
    {
        label: '子项目金额',
        name: 'project_price',
        props: {
            placeholder: '请输入子项目金额'
        }
    },
    {
        label: '已开题金额',
        name: 'proposaled_amount',
        props: {
            placeholder: '请输入已开题金额'
        }
    },
    {
        label: '可开题金额',
        name: 'open_proposal_amount',
        props: {
            placeholder: '请输入可开题金额'
        }
    },
];


// 子项目列表
export const getSubprojectTable = ({ type, proposal_type, isRedo, analyzeTodoType }: ObjType) => {
    if (type === 'projectProposal') { // 开题任务-项目开题
        return true;
    } else if (type === 'proposalAgency') {
        if (proposal_type === 7 || !isRedo) {
            return true
        }
    } else if (type === 'outsourceProjectProposal' || type === 'outsourceDataReturn' || type === 'outsourceDataReview') {// 委外管理-委外项目开题、委外数据返回、委外数据审核
        return true;
    } else if (type === 'analyzeTodoList') {
        if (analyzeTodoType !== 1) return true;
    } else if (type === 'terminateOrderSettle' || type === 'terminateProposalSettle') {
        return true
    } else if (type === 'terminateOrderSettle') {
        return true;
    } else if (type === 'terminateProposalSettle') {
        return true;
    }
};

// 委外信息
export const getOutsourceInfo = ({ type, proposal_type, analyzeTodoType, isOrderOutsource }: ObjType) => {
    if (type === 'outsourceProjectProposal') {
        return true;
    } else if (type === 'outsourceDataReturn') {
        return true;
    } else if (type === 'analyzeTodoList') {
        if (analyzeTodoType === 2) return true;
    } else if (type === 'terminateOrderSettle') {
        if (isOrderOutsource) {
            return true;
        }
    } else if (type === 'terminateProposalSettle') {
        const proposalTypes = [11, 12, 13];
        if (proposalTypes.includes(proposal_type)) return true;
    }
};

// 分析信息
export const getAnalysisInfo = ({ type, proposal_type }: ObjType) => {
    if (type === 'projectProposal' || type === 'proposalAgency') {
        if (proposal_type !== 7) {
            return true;
        }
    } else if (type === 'outsourceProjectProposal' || type === 'outsourceDataReturn' || type === 'outsourceDataReview') {
        return true;
    } else if (type === 'analyzeTodoList') {
        if (proposal_type !== 7) {
            return true;
        }
    } else if (type === 'terminateProposalSettle') {
        if (proposal_type !== 7) {
            return true;
        }
    } else if (type === 'analyzeTodoList') {
        return true;
    } else if (type === 'terminateProposalSettle') {
        return true;
    }
}

// 样本列表
export const getSampleList = ({ type, proposal_type }: ObjType) => {
    if (type === 'projectProposal' || type === 'proposalAgency') {
        if (proposal_type !== 7) {
            return true;
        }
    } else if (type === 'outsourceProjectProposal' || type === 'outsourceDataReturn' || type === 'outsourceDataReview') {
        return true;
    } else if (type === 'analyzeTodoList') {
        return true;
    } else if (type === 'terminateOrderSettle') {
        return true;
    } else if (type === 'analyzeTodoList') {
        return true;
    } else if (type === 'terminateOrderSettle') {
        return true;
    } else if (type === 'terminateProposalSettle') {
        return true;
    }
}


export const getEmailButton = ({ type, proposal_type, isRedo }: ObjType) => {
    if (type === 'projectProposal' && proposal_type !== 7) {
        return true;
    } else if (type === 'proposalAgency' && !isRedo) {
        return true;
    } else if (type === 'outsourceProjectProposal') {
        return true;
    }
};

export const submitTypeMap: Record<string, number> = {
    projectProposal: 0,
    proposalAgency: 0,
    outsourceProjectProposal: 1,
    outsourceDataReturn: 1,
    outsourceDataReview: 1,
    analyzeTodoList: 4,
    terminateOrderSettle: 2,
    terminateProposalSettle: 3,
};

// 额外的禁止
export const getExtraDisabled = (type: string) => {
    return type === 'outsourceDataReturn' || type === 'outsourceDataReview';
};


export const outsourceTypeMap: Record<string, string> = {
    12: '全委外',
    11: '委外测序',
    13: '委外仅分析',
};