export const headerStyle: ObjType = { position: 'sticky', top: 0, zIndex: 9, boxShadow: '0 24px 0px #f5f5f5' };
export const collapseStyle = { marginBottom: 24 };

// 合同信息
export const contractData: ObjType[] = [
    {
        label: '合同编号',
        name: 'contract_code',
        props: {
            placeholder: '合同编号'
        }
    },
    {
        label: '合同名称',
        name: 'contract_name',
        props: {
            placeholder: '合同名称'
        }
    },
    {
        label: '客户单位',
        name: 'customer_name',
        props: {
            placeholder: '客户单位'
        }
    },
    {
        label: '客户姓名',
        name: 'contact_name',
        props: {
            placeholder: '客户姓名'
        }
    },
    {
        label: '销售姓名',
        name: 'sale_man',
        props: {
            placeholder: '销售姓名'
        }
    },
    {
        label: '乙方单位',
        name: 'part_b_company',
        props: {
            placeholder: '乙方单位'
        }
    },
    {
        // TODO：待定
        label: '客户级别',
        name: 'customer_level',
        props: {
            placeholder: '客户级别'
        }
    },
    {
        label: '合同金额 ',
        name: 'total_amount',
        props: {
            placeholder: '合同金额 '
        }
    },
    {
        label: '总收款金额',
        name: 'total_collected_amount',
        props: {
            placeholder: '总收款金额'
        }
    },
    {
        label: '已开题金额',
        name: 'proposed_amount',
        props: {
            placeholder: '已开题金额'
        }
    },
    {
        label: '可开题金额',
        name: 'open_proposal_amount',
        props: {
            placeholder: '可开题金额'
        }
    },
    {
        label: '已结题金额',
        name: 'completed_amount',
        props: {
            placeholder: '已结题金额'
        }
    },
    {
        label: '签署方式',
        name: 'sign_type',
        props: {
            placeholder: '签署方式'
        }
    },
];

// 子项目信息
export const subProjectData: ObjType[] = [
    {
        label: '子项目编号',
        name: 'project_code',
        props: {
            placeholder: '子项目编号'
        }
    },
    {
        label: '产品名称',
        name: 'product_name',
        props: {
            placeholder: '产品名称'
        }
    },
    {
        label: '实验平台',
        name: 'seq_machine',
        props: {
            placeholder: '实验平台'
        }
    },
    {
        label: '测序策略',
        name: 'seq_type',
        props: {
            placeholder: '测序策略'
        }
    },
    {
        label: '样本数量',
        name: 'sample_num',
        props: {
            placeholder: '样本数量'
        }
    },
    {
        label: '样本单价',
        name: 'price',
        props: {
            placeholder: '样本单价'
        }
    },
    {
        label: '子项目金额',
        name: 'project_price',
        props: {
            placeholder: '子项目金额'
        }
    },
    {
        label: '已开题金额',
        name: 'proposed_amt',
        props: {
            placeholder: '已开题金额'
        }
    },
    {
        label: '可开题金额',
        name: 'open_proposal_amt',
        props: {
            placeholder: '可开题金额'
        }
    },
    {
        label: '实际测序数据量',
        name: 'require_data',
        props: {
            placeholder: '实际测序数据量'
        }
    },
    {
        label: '数据量单位',
        name: 'unit_data',
        props: {
            placeholder: '数据量单位'
        }
    },
];

