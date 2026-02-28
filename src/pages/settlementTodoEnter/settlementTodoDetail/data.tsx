// 运营
export const operationSettlementColumns: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        width: 80,
        align: 'center',
        render: (text: number, record: ObjType, index: number) => index + 1,
    },
    {
        title: '合同编号',
        dataIndex: 'contract_num',
        align: 'center',
    },
    {
        title: '客户单位',
        dataIndex: 'customer_unit',
        align: 'center',
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        align: 'center',
    },
    {
        title: '开题单号',
        dataIndex: 'task_code',
        align: 'center',
    },
    {
        title: '订单编号',
        dataIndex: 'sample_baths',
        align: 'center',
    },
    {
        title: '产品名称',
        dataIndex: 'product_name',
        align: 'center',
    },
    {
        title: '开题样本数量',
        dataIndex: 'sample_num',
        align: 'right',
    },
    {
        title: '开题总金额',
        dataIndex: 'total_proposal_amount',
        align: 'right',
    },
];

// 结算单基本信息
export const settlementBaseColumns: ObjType[] = [
    {
        title: '结算单号',
        dataIndex: 'settlement_code',
        align: 'center',
    },
    {
        title: '结算单样本数量',
        dataIndex: 'settle_num',
        align: 'center',
    },
    {
        title: '币种',
        dataIndex: 'currency',
        align: 'center',
    },
    {
        title: '结算金额',
        dataIndex: 'settle_amount',
        align: 'right',
    },
];

// 客户
export const customerSettlementColumns: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        width: 80,
        align: 'center',
        render: (text: number, record: ObjType, index: number) => index + 1,
    },
    {
        title: '合同编号',
        dataIndex: 'contract_num',
        align: 'center',
    },
    {
        title: '客户单位',
        dataIndex: 'customer_unit',
        align: 'center',
        editable: true,
        componentType: 'input',
    },
    {
        title: '客户姓名',
        dataIndex: 'customer_name',
        align: 'center',
        editable: true,
        componentType: 'input',
    },
    {
        title: '开题单号',
        dataIndex: 'task_code',
        align: 'center',
    },
    {
        title: '订单编号',
        dataIndex: 'sample_baths',
        align: 'center',
    },
    {
        title: '产品名称',
        dataIndex: 'product_name',
        align: 'center',
        editable: true,
        componentType: 'input',
    },
    {
        title: '开题样本数量',
        dataIndex: 'sample_num',
        align: 'center',
        editable: true,
        componentType: 'number',
    },
    {
        title: '开题总金额',
        dataIndex: 'total_proposal_amount',
        align: 'right',
        editable: true,
        componentType: 'numberDecimal',
    },
    {
        title: '结算说明',
        dataIndex: 'settlement_remark',
        align: 'center',
        editable: true,
        componentType: 'input',
    },
];

// 邮件
export const emailColumns: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        width: 80,
        align: 'center',
        render: (text: number, record: ObjType, index: number) => index + 1,
    },
    {
        title: '类型',
        dataIndex: 'type',
        align: 'center',
    },
    {
        title: '单号',
        dataIndex: 'task_code',
        align: 'center',
    },
    {
        title: '操作',
        dataIndex: 'operate',
        align: 'center',
    },
];

// 已发送邮件
export const emailedColumns: ObjType[] = [
    ...emailColumns,
    {
        title: '发送次数',
        dataIndex: 'send_count',
        align: 'center',
    },
];

export const editFields = [
    'customer_unit',
    'customer_name',
    'product_name',
    'sample_num',
    'total_proposal_amount',
    'settlement_remark',
];
export const marginTitleStyle = { marginBottom: 16 };
export const marginTableStyle = { margin: 16 };
export const iconStyle = { width: 16, height: 16, cursor: 'pointer' };
export const headerStyle: React.CSSProperties = { position: 'sticky', top: 0, zIndex: 9 };
