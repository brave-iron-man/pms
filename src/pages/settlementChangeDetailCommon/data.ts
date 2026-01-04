import { getAmountThousandth } from '@/utils/tools';
export const applyAmountColumns = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        fixed: 'left',
        width: 80,
        align: 'center',
        render: (_: any, __: any, index: number) => index + 1,
    },
    {
        title: '结算单号',
        dataIndex: 'settlement_code',
        fixed: 'left',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contract_num',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '子项目编号',
        dataIndex: 'sub_project_code',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        width: 120,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '销售姓名',
        dataIndex: 'sale_man',
        width: 120,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '产品名称',
        dataIndex: 'product_name',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '原开题金额',
        dataIndex: 'proposal_amount',
        width: 150,
        align: 'center',
        render: (value: number) => getAmountThousandth({ value }),
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '原增值金额',
        dataIndex: 'increment_amount',
        width: 150,
        align: 'center',
        render: (value: number) => getAmountThousandth({ value }),
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '变更后开题金额',
        dataIndex: 'proposal_amount_changed',
        width: 180,
        align: 'center',
        render: (value: number) => getAmountThousandth({ value }),
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
        componentType: 'number',
        editable: true,
    },
    {
        title: '变更后增值金额',
        dataIndex: 'increment_amount_changed',
        width: 180,
        align: 'center',
        render: (value: number) => getAmountThousandth({ value }),
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
        componentType: 'number',
        editable: true,
    },
];
export const applyProductColumns = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        fixed: 'left',
        width: 80,
        align: 'center',
        render: (_: any, __: any, index: number) => index + 1,
    },
    {
        title: '结算单号',
        dataIndex: 'settlement_code',
        fixed: 'left',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contract_num',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '子项目编号',
        dataIndex: 'sub_project_code',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        width: 120,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '销售姓名',
        dataIndex: 'sale_man',
        width: 120,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '原产品编码',
        dataIndex: 'product_code',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '变更后产品编码',
        dataIndex: 'product_code_changed',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
        editable: true,
        componentType: 'select',
    },
    {
        title: '原产品名称',
        dataIndex: 'product_name',
        width: 350,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '变更后产品名称',
        dataIndex: 'product_name_changed',
        width: 350,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '原提成点（%）',
        dataIndex: 'comm_point',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '变更后提成点（%）',
        dataIndex: 'comm_point_changed',
        width: 180,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '备注',
        dataIndex: 'remark',
        width: 180,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
        editable: true,
        componentType: 'input',
    },
];

export const reviewAmountColumns = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        fixed: 'left',
        width: 80,
        align: 'center',
        render: (_: any, __: any, index: number) => index + 1,
    },
    {
        title: '结算单号',
        dataIndex: 'settlement_code',
        fixed: 'left',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contract_num',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '子项目编号',
        dataIndex: 'sub_project_code',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        width: 120,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '销售姓名',
        dataIndex: 'sale_man',
        width: 120,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '产品名称',
        dataIndex: 'name_cn',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '原开题金额',
        dataIndex: 'proposal_amount',
        width: 150,
        align: 'center',
        render: (value: number) => getAmountThousandth({ value }),
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '原增值金额',
        dataIndex: 'increment_amount',
        width: 150,
        align: 'center',
        render: (value: number) => getAmountThousandth({ value }),
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '变更后开题金额',
        dataIndex: 'proposal_amount_changed',
        width: 180,
        align: 'center',
        render: (value: number) => getAmountThousandth({ value }),
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '变更后增值金额',
        dataIndex: 'increment_amount_changed',
        width: 180,
        align: 'center',
        render: (value: number) => getAmountThousandth({ value }),
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
];

export const reviewProductColumns = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        fixed: 'left',
        width: 80,
        align: 'center',
        render: (_: any, __: any, index: number) => index + 1,
    },
    {
        title: '结算单号',
        dataIndex: 'settlement_code',
        fixed: 'left',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '开题单号',
        dataIndex: 'task_code',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '合同编号',
        dataIndex: 'contract_num',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '子项目编号',
        dataIndex: 'sub_project_code',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        width: 120,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '销售姓名',
        dataIndex: 'sale_man',
        width: 120,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '原产品编码',
        dataIndex: 'product_code',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '变更后产品编码',
        dataIndex: 'product_code_changed',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '原产品名称',
        dataIndex: 'product_name',
        width: 350,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '变更后产品名称',
        dataIndex: 'product_name_changed',
        width: 350,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '原提成点（%）',
        dataIndex: 'comm_point',
        width: 150,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
    {
        title: '变更后提成点（%）',
        dataIndex: 'comm_point_changed',
        width: 180,
        align: 'center',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
        editable: true,
        componentType: 'percentNumber',
    },
    {
        title: '备注',
        dataIndex: 'remark',
        width: 180,
        align: 'center',
        editable: true,
        componentType: 'input',
        props: {
            tableName: 'settlementChangeList',
            singleSearch: true,
        },
    },
];
export const headerStyle: React.CSSProperties = { position: 'sticky', top: 0, zIndex: 9, boxShadow: '0 1px 5px #ccc', borderRadius: "4px 4px 0 0" };

export const getColumns = ({ type, change_type }: ObjType) => {
    if (type === 'apply') {
        return change_type ? applyAmountColumns : applyProductColumns
    }
    return change_type ? reviewProductColumns : reviewProductColumns
}

export const getEditFields = ({ type, change_type }: ObjType) => {
    if (type === 'apply') {
        return change_type ? ['proposal_amount_changed', 'increment_amount_changed'] : ['product_code_changed', 'remark']

    }
    return change_type ? [] : ['comm_point_changed']
}

export const getAmountFields = (change_type: number) => {
    if (change_type) {
        return ['proposal_amount', 'increment_amount', 'proposal_amount_changed', 'increment_amount_changed']
    }
    return [];
};
