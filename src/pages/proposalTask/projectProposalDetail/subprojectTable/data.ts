export const columns: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        width: 60,
        fixed: 'left',
        render: (text: any, record: ObjType, index: number) => index + 1,
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        fixed: 'left',
    },
    {
        title: '子项目编号',
        dataIndex: 'sub_project_code',
    },
    {
        title: '子项目金额',
        dataIndex: 'sub_project_amount',
    },
    {
        title: '已开题金额',
        dataIndex: 'proposed_amount',
    },
    {
        title: '可开题金额',
        dataIndex: 'open_proposal_amount',
    },
    {
        title: '信用金额',
        dataIndex: 'credit_amount',
    },
    {
        title: '实际开题金额',
        dataIndex: 'actual_proposal_amount',
    },
    {
        title: '开题金额',
        dataIndex: 'proposal_amount',
        fixed: 'right',
        editable: true,
    },
    {
        title: '增值金额',
        dataIndex: 'increment_amount',
        fixed: 'right',
        editable: true,
    },
];

export const addColumns: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        width: 60,
        fixed: 'left',
        render: (text: any, record: ObjType, index: number) => index + 1,
    },
    {
        title: '合同编号',
        dataIndex: 'contract_code',
        fixed: 'left',
    },
    {
        title: '子项目编号',
        dataIndex: 'sub_project_code',
    },
    {
        title: '子项目名称',
        dataIndex: 'sub_project_name',
    },
    {
        title: '客户名称',
        dataIndex: 'customer_name',
    },
    {
        title: '客户单位',
        dataIndex: 'customer_unit',
    },
    {
        title: '子项目金额',
        dataIndex: 'sub_project_amount',
    },
];

export const editFields = ['proposal_amount', 'increment_amount'];
