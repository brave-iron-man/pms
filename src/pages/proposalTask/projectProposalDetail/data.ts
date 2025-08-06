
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
        name: 'customer_unit',
        props: {
            placeholder: '请输入客户单位'
        }
    },
    {
        label: '客户姓名',
        name: 'customer_name',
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
        name: 'proposed_amount',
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
        name: 'sub_project_code',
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
        name: 'platform',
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
        name: 'sample_price',
        props: {
            placeholder: '请输入样本单价'
        }
    },
    {
        label: '子项目金额',
        name: 'sub_project_amount',
        props: {
            placeholder: '请输入子项目金额'
        }
    },
    {
        label: '已开题金额',
        name: 'sub_project_already_amount',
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

export const taskTimeState = [0, 1, 2, 3];