import { tabsStore, creditManageStore, saleCreditManageStore } from '@/stores';

const { addTabKeys } = tabsStore;

const pageMap: ObjType = {
    creditAmountReview: {
        detail: 'creditAmountReviewDetail',
        setData: creditManageStore.setCreditAmountReviewDetail,
    },
    saleCreditAmountReview: {
        detail: 'saleCreditAmountReviewDetail',
        setData: saleCreditManageStore.setSaleCreditAmountReviewDetail,
    },
};

export const columns = (tab: string, page: string, refreshChange?: () => void): any => {
    const waitReviewColumn = [
        {
            title: '申请单号',
            dataIndex: 'flow_no',
            width: 120,
            fixed: 'left',
            props: {
                tableName: 'p_credittask',
                singleSearch: true,
            },
            render: (text: string, record: ObjType) => {
                return (
                    <a
                        onClick={(e) => {
                            e.preventDefault();
                            pageMap[page].setData({
                                ids: [record.id],
                                // type: 'edit',
                                type: 'view', // 产品要求不可编辑，说能编辑太乱了
                                subNode: 'pending',
                                node: 'approval',
                                workflow_node: 1400,
                                credit_type: record.credit_type?.value || 0,
                                list: refreshChange,
                            });
                            setTimeout(() => addTabKeys(pageMap[page].detail));
                        }}
                    >
                        {text}
                    </a>
                );
            },
        },
        {
            title: '审核状态',
            dataIndex: 'approval_state',
            width: 150,
            props: {
                tableName: 'p_credittask',
                checkboxOptions: [
                    {
                        label: '待提交',
                        value: -1,
                    },
                    {
                        label: '审批中',
                        value: 0,
                    },
                    {
                        label: '审批通过',
                        value: 1,
                    },
                    {
                        label: '审批驳回',
                        value: 2,
                    },
                ],
            },
            render: (data: ObjType) => data?.label,
        },
        {
            title: '信用金额类型',
            dataIndex: 'credit_type',
            width: 150,
            props: {
                tableName: 'p_credittask',
                singleSearch: true,
            },
            render: (data: ObjType) => data?.label,
        },
        {
            title: '申请人员',
            dataIndex: 'apply_user',
            props: {
                tableName: 'p_credittask',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            props: {
                tableName: 'p_creditcontract',
                multiSearch: true,
            },
            width: 120,
        },
        {
            title: '客户单位',
            dataIndex: 'part_a_company',
            props: {
                tableName: 'p_creditcontract',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '课题组',
            dataIndex: 'group_name',
            props: {
                tableName: 'p_creditcontract',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '客户姓名',
            dataIndex: 'name_cn',
            width: 150,
            props: {
                tableName: 'm_contact',
                singleSearch: true,
            },
        },
        {
            title: '申请信用金额',
            dataIndex: 'apply_credit_amount',
            width: 150,
            props: {
                tableName: 'p_credittask',
                rangeSearch: true,
            },
        },
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            props: {
                tableName: 'p_creditcontract',
                multiSearch: true,
            },
            width: 150,
        },
        {
            title: '开题单号',
            dataIndex: 'task_code',
            props: {
                tableName: 'p_creditcontract',
                singleSearch: true,
            },
            width: 140,
        },
        {
            title: '申请原因',
            dataIndex: 'apply_reason',
            props: {
                tableName: 'p_credittask',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '操作人员',
            dataIndex: 'operate_user_name',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '备注',
            dataIndex: 'operate_remark',
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '操作时间',
            dataIndex: 'operate_time',
            props: {
                tableName: 'pl_operaterecord',
                showTime: true,
            },
            width: 180,
        },
    ];

    const reviewedColumn = [
        {
            title: '申请单号',
            dataIndex: 'flow_no',
            width: 150,
            fixed: 'left',
            props: {
                tableName: 'p_credittask',
                singleSearch: true,
            },
            render: (text: string, record: ObjType) => {
                return (
                    <a
                        onClick={(e) => {
                            e.preventDefault();
                            pageMap[page].setData({
                                ids: [record.id],
                                type: 'view',
                                subNode: 'processed',
                                node: 'approval',
                                workflow_node: 1400,
                                credit_type: record.credit_type?.value || 0,
                            });
                            setTimeout(() => addTabKeys(pageMap[page].detail));
                        }}
                    >
                        {text}
                    </a>
                );
            },
        },
        {
            title: '审核状态',
            dataIndex: 'approval_state',
            width: 150,
            props: {
                tableName: 'p_credittask',
                checkboxOptions: [
                    {
                        label: '待提交',
                        value: -1,
                    },
                    {
                        label: '审批中',
                        value: 0,
                    },
                    {
                        label: '审批通过',
                        value: 1,
                    },
                    {
                        label: '审批驳回',
                        value: 2,
                    },
                ],
            },
            render: (data: ObjType) => data?.label,
        },
        {
            title: '信用额度类型',
            dataIndex: 'credit_type',
            width: 150,
            props: {
                tableName: 'p_credittask',
                singleSearch: true,
            },
        },
        {
            title: '申请人员',
            dataIndex: 'apply_user',
            width: 120,
            props: {
                tableName: 'p_credittask',
                singleSearch: true,
            },
        },
        {
            title: '合同编号',
            dataIndex: 'contract_code',
            width: 150,
            props: {
                tableName: 'p_creditcontract',
                multiSearch: true,
            },
        },
        {
            title: '客户单位',
            dataIndex: 'part_a_company',
            width: 150,
            props: {
                tableName: 'p_creditcontract',
                singleSearch: true,
            },
        },
        {
            title: '课题组',
            dataIndex: 'group_name',
            width: 150,
            props: {
                tableName: 'p_creditcontract',
                singleSearch: true,
            },
        },
        {
            title: '客户姓名',
            dataIndex: 'name_cn',
            width: 150,
            props: {
                tableName: 'm_contact',
                singleSearch: true,
            },
        },
        {
            title: '申请信用金额',
            dataIndex: 'apply_credit_amount',
            width: 150,
            props: {
                tableName: 'p_credittask',
                rangeSearch: true,
            },
        },
        {
            title: '入库单号',
            dataIndex: 'storage_code',
            width: 150,
            props: {
                tableName: 'p_creditcontract',
                singleSearch: true,
            },
        },
        {
            title: '开题单号',
            dataIndex: 'task_code',
            width: 150,
            props: {
                tableName: 'p_creditcontract',
                singleSearch: true,
            },
        },
        {
            title: '申请原因',
            dataIndex: 'apply_reason',
            width: 150,
            props: {
                tableName: 'p_credittask',
                singleSearch: true,
            },
        },
        {
            title: '操作人员',
            dataIndex: 'operate_user_name',
            width: 150,
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
        },
        {
            title: '备注',
            dataIndex: 'operate_remark',
            width: 120,
            props: {
                tableName: 'pl_operaterecord',
                singleSearch: true,
            },
        },
        {
            title: '操作时间',
            dataIndex: 'operate_time',
            width: 180,
            props: {
                tableName: 'pl_operaterecord',
                showTime: true,
            },
        },
    ];

    const COLUMN_MAP: Record<string, any> = {
        '1': waitReviewColumn,
        '2': reviewedColumn,
    };

    if (COLUMN_MAP[tab]) {
        return COLUMN_MAP[tab];
    }

    return waitReviewColumn;
};
