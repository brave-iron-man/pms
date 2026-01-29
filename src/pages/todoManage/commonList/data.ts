import {
    tabsStore,
    contractManageStore,
    addValueManageStore,
    saleAddValueManageStore,
    creditManageStore,
    saleCreditManageStore,
    writeOffManageStore,
    saleWriteOffManageStore,
    advanceManageStore,
    saleAdvanceManageStore,
    receivableManageStore,
    saleReceivableManageStore,
} from '@/stores';
const { addTabKeys, removeTabKeys } = tabsStore;
const { setContractDetail, setContractReturnDetail, setBillReviewDetail } = contractManageStore;
const { setAddValueReview, setAddValueChangeReview } = addValueManageStore;
const { setSaleAddValueReview, setSaleAddValueChangeReview } = saleAddValueManageStore;
const { setCreditAmountReviewDetail } = creditManageStore;
const { setSaleCreditAmountReviewDetail } = saleCreditManageStore;
const { setReverseWriteOffReviewDetail } = writeOffManageStore;
const { setSaleReverseWriteOffReviewDetail } = saleWriteOffManageStore;
const { setAdvanceClaimReview } = advanceManageStore;
const { setSaleAdvanceClaimReview } = saleAdvanceManageStore;
const { setBadDebtReview } = receivableManageStore;
const { setSaleBadDebtReview } = saleReceivableManageStore;

// 流程ID
// 200是合同管理-关闭按钮
// 400是合同管理-启动按钮
// 100合同返还（无需返还按钮)
// 300是合同返还（退回按钮）
// 500是对账单提交

// 700是增值启用
// 1000是增值提前启用
// 800是增值禁用
// 900是增值重新启用（增值禁用管理的启用）
// 1100是增值变更

// 1400是信用额申请

// 1700是反核销申请

// 1800是垫款管理申请

// 2100是坏账管理
export const workflowChange = ({
    page,
    navigate,
    workflow_node,
    business_id,
    business_no,
    department,
    businsess_json,
    list,
}: ObjType) => {
    if (workflow_node === 200 || workflow_node === 400) {
        // 合同数据-启用和关闭
        setContractDetail({
            list,
            workflow_node,
            ids: [business_id],
            contract_code: business_no,
            isShowButton: page === 'todoHandle',
            code:
                workflow_node === 200
                    ? 'pms_business_contract_data_close_audit'
                    : 'pms_business_contract_data_open_audit',
            removeChange: () => {
                removeTabKeys('contractDetail');
                navigate('/pms/todoHandle');
            },
        });
        addTabKeys('contractDetail');
    } else if (workflow_node === 100 || workflow_node === 300) {
        // 合同返还-无需返还和退回
        setContractReturnDetail({
            list,
            workflow_node,
            ids: [business_id],
            contract_code: business_no,
            isShowButton: page === 'todoHandle',
            code:
                workflow_node === 100
                    ? 'pms_business_contract_return_noreturn_audit'
                    : 'pms_business_contract_return_returnback_audit',
            removeChange: () => {
                removeTabKeys('contractReturnDetail');
                navigate('/pms/todoHandle');
            },
        });
        addTabKeys('contractReturnDetail');
    } else if (workflow_node === 500) {
        // 对账单审核
        setBillReviewDetail({
            list,
            ids: [business_id],
            workflow_node: 500,
            type: page === 'todoHandle' ? 'edit' : 'view',
        });
        addTabKeys('billReviewDetail');
    } else if (workflow_node === 800) {
        // 禁用-没有禁用
        addTabKeys('addValueDisableReview');
        // addTabKeys(department === '商务部' ? 'addValueDisableReview' : 'saleAddValueDisableReview');
    } else if (workflow_node === 700 || workflow_node === 900 || workflow_node === 1000 || workflow_node === 1100) {
        // 启用、提前启用、重新启用以及变更
        const setState =
            workflow_node === 1100
                ? department === '商务部'
                    ? setAddValueChangeReview
                    : setSaleAddValueChangeReview
                : department === '商务部'
                    ? setAddValueReview
                    : setSaleAddValueReview;
        setState({
            list,
            workflow_node,
            id: business_id,
            activeKey: page === 'todoHandle' ? '-1' : '0',
            page: workflow_node === 1100 ? 'changeReview' : 'review',
            title: workflow_node === 1100 ? '增值变更审核详情' : '增值启用审核详情',
        });
        addTabKeys(
            workflow_node === 1100
                ? department === '商务部'
                    ? 'addValueChangeReviewDetail'
                    : 'saleAddValueChangeReviewDetail'
                : department === '商务部'
                    ? 'addValueReviewDetail'
                    : 'saleAddValueReviewDetail'
        );
    } else if (workflow_node === 1400) {
        // 信用
        const setState = department === '商务部' ? setCreditAmountReviewDetail : setSaleCreditAmountReviewDetail;
        setState({
            list,
            workflow_node,
            ids: [business_id],
            type: 'view',
            subNode: page === 'todoHandle' ? 'pending' : 'processed',
            node: 'approval',
            credit_type: businsess_json.credit_type,
            removeChange: () => {
                removeTabKeys(department === '商务部' ? 'creditAmountReviewDetail' : 'saleCreditAmountReviewDetail');
                navigate('/pms/todoHandle');
            },
        });
        addTabKeys(department === '商务部' ? 'creditAmountReviewDetail' : 'saleCreditAmountReviewDetail');
    } else if (workflow_node === 1700) {
        // 核销
        const setState = department === '商务部' ? setReverseWriteOffReviewDetail : setSaleReverseWriteOffReviewDetail;
        setState({
            list,
            workflow_node,
            ids: [business_id],
            removeChange: () => {
                removeTabKeys(
                    department === '商务部' ? 'reverseWriteOffReviewDetail' : 'saleReverseWriteOffReviewDetail'
                );
                navigate('/pms/todoHandle');
            },
        });
        addTabKeys(department === '商务部' ? 'reverseWriteOffReviewDetail' : 'saleReverseWriteOffReviewDetail');
    } else if (workflow_node === 1800) {
        // 预收
        const setState = department === '商务部' ? setAdvanceClaimReview : setSaleAdvanceClaimReview;
        setState({
            list,
            workflow_node,
            id: business_id,
            type: 'review',
            activeKey: page === 'todoHandle' ? '-1' : '0',
        });
        addTabKeys(department === '商务部' ? 'advanceClaimReviewDetail' : 'saleAdvanceClaimReviewDetail');
    } else if (workflow_node === 2100) {
        // 应收
        const setState = department === '商务部' ? setBadDebtReview : setSaleBadDebtReview;
        setState({
            list,
            workflow_node,
            id: business_id,
            type: 'review',
            activeKey: page === 'todoHandle' ? '0' : '1',
        });
        addTabKeys(department === '商务部' ? 'badDebtReviewDetail' : 'saleBadDebtReviewDetail');
    }
};

export const tagColorMap: Record<string, string> = {
    2: 'success',
    3: 'error',
    4: 'default',
};

export const nodeState: Record<string, string> = {
    2: '通过',
    3: '驳回',
    4: '已跳过',
};

const workflowName: ObjType[] = [
    {
        label: '合同管理-启动按钮',
        value: '400'
    },
    {
        label: '合同管理-关闭按钮',
        value: '200'
    },
    {
        label: '合同返还（无需返还按钮)',
        value: '100'
    },
    {
        label: '合同返还（退回按钮）',
        value: '300'
    },
    {
        label: '对账单提交',
        value: '500'
    },
    {
        label: '增值启用',
        value: '700'
    },
    {
        label: '增值禁用',
        value: '800'
    },
    {
        label: '增值重新启用',
        value: '900'
    },
    {
        label: '增值提前启用',
        value: '1000'
    },
    {
        label: '增值变更',
        value: '1100'
    },
    {
        label: '信用额申请',
        value: '1400'
    },
    {
        label: '反核销申请',
        value: '1700'
    },
    {
        label: '垫款管理申请',
        value: '1800'
    },
    {
        label: '坏账管理',
        value: '2100'
    },
];

// worflow_node-这个表名是前端自定义的，为了适配表格组件
const columnsHandle: ObjType[] = [
    {
        title: '单据编码',
        dataIndex: 'business_no',
        fixed: 'left',
        props: {
            tableName: 'worflow_node',
            singleSearch: true,
            isNull: false,
            isPrecision: false,
        }
    },
    {
        title: '流程名称',
        dataIndex: 'workflow_name',
        props: {
            tableName: 'worflow_node',
            checkboxOptions: workflowName,
        }
    },
    {
        title: '主题',
        dataIndex: 'subject',
        ellipsis: true,
    },
    {
        title: '接收时间',
        dataIndex: 'create_order_time',
        // 接口暂不支持范围搜索
    },
];

const columnsHandled: ObjType[] = [
    {
        title: '单据编码',
        dataIndex: 'business_no',
        fixed: 'left',
        props: {
            tableName: 'worflow_node',
            singleSearch: true,
            isNull: false,
            isPrecision: false,
        }
    },
    {
        title: '流程名称',
        dataIndex: 'workflow_name',
        props: {
            tableName: 'worflow_node',
            checkboxOptions: workflowName,
            isNull: false,
            isPrecision: false,
        }
    },
    {
        title: '主题',
        dataIndex: 'subject',
        ellipsis: true,
    },
    {
        title: '处理结果',
        dataIndex: 'node_state',
        // render: (text: number) => nodeState[text],
        props: {
            tableName: 'worflow_node',
            checkboxOptions: [
                {
                    label: '通过',
                    value: '2'
                },
                {
                    label: '驳回',
                    value: '3'
                },
                {
                    label: '已跳过',
                    value: '4'
                },
            ],
        }
    },
    {
        title: '处理意见',
        dataIndex: 'suggestion_feedback',
        props: {
            tableName: 'worflow_node',
            singleSearch: true,
            isNull: false,
            isPrecision: false,
        }
    },
    {
        title: '接收时间',
        dataIndex: 'create_time',
        // 后端说是一样的
        // dataIndex: 'create_order_time',
        // 接口暂不支持范围搜索
    },
    {
        title: '完成时间',
        dataIndex: 'deal_time',
        // 接口暂不支持范围搜索
    },
];

export const columnsMap: ObjType = {
    todoHandle: columnsHandle,
    todoHandled: columnsHandled,
};
