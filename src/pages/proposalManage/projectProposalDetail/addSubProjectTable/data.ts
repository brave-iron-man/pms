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