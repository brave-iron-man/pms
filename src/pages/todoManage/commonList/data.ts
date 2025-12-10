import { tabsStore, addValueManageStore, contractManageStore, creditManageStore, writeOffManageStore, advanceManageStore, receivableManageStore } from "@/stores";
const { addTabKeys } = tabsStore;
const { setContractDetail, setContractReturnDetail, setBillReviewDetail } = contractManageStore;
const { setAddValueReview, setAddValueChangeReview } = addValueManageStore;
const { setCreditAmountReviewDetail } = creditManageStore;
const { setReverseWriteOffReviewDetail } = writeOffManageStore;
const { setAdvanceClaimReview } = advanceManageStore;
const { setBadDebtReview } = receivableManageStore;

// 流程ID
// 200是合同管理-关闭按钮；
// 400是合同管理-启动按钮；
// 100合同返还（无需返还按钮)；
// 300是合同返还（退回按钮）；

// 700是增值启用；
// 800是增值禁用；
// 900是增值重新启用；
// 1000是增值提前启用；
// 1100是增值变更；

// 1400是信用额申请；

// 1800是垫款管理申请；
export const workflowChange = ({
    page,
    node,
    business_id,
    business_no,
}: ObjType) => {

    if (node === 200 || node === 400) {
        setContractDetail({
            id: business_id,
            contract_code: business_no,
        });
        addTabKeys('contractDetail')
    } else if (node === 100 || node === 300) {
        setContractReturnDetail({
            id: business_id,
            contract_code: business_no,
            activeKey: node === 100 ? '0' : '2',
        });
        addTabKeys('contractReturnDetail');
    } else if (node === 500) {
        setBillReviewDetail({
            type: 'edit',
            ids: [business_id],
        });
        addTabKeys('billReviewDetail');
    } else if (node === 800) {
        addTabKeys('addValueDisableReview');
    } else if (node === 700 || node === 900 || node === 1000 || node === 1100) {
        const setState = node === 1100 ? setAddValueChangeReview : setAddValueReview;
        setState({
            id: business_id,
            activeKey: page === 'todoHandle' ? '-1' : '0',
            page: node === 1100 ? 'changeReview' : 'addValueReview',
            title: node === 1100 ? '增值变更审核详情' : '增值启用审核详情',
        });
        addTabKeys(node === 1100 ? 'addValueChangeReviewDetail' : 'addValueReviewDetail');
    } else if (node === 1400) {
        setCreditAmountReviewDetail({
            ids: [business_id],
            type: 'view',
            subNode: 'pending',
            node: 'approval',
            credit_type: 0, // 看代码没用到
        });
        addTabKeys('creditAmountReviewDetail');
    } else if (node === 22222) { // 核销管理
        setReverseWriteOffReviewDetail({
            ids: [business_id],
        });
        addTabKeys('reverseWriteOffReviewDetail');
    } else if (node === 1800) {
        setAdvanceClaimReview({
            id: business_id,
            type: 'review',
            activeKey: page === 'todoHandle' ? '-1' : '0',
        })
        addTabKeys('advanceClaimReviewDetail');
    } else if (node === 33333) { // 应收管理
        setBadDebtReview({
            id: business_id,
            type: 'review',
            activeKey: page === 'todoHandle' ? '0' : '1',
        })
        addTabKeys('badDebtReviewDetail')
    }
};

export const tagColorMap: Record<string, string> = {
    0: 'processing',
    1: 'default',
    2: 'success',
    3: 'error',
};

export const nodeState: Record<string, string> = { 1: '未处理', 2: '通过', 3: '驳回' };
const columnsHandle: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        align: 'center',
        width: 80,
    },
    {
        title: '单据编码',
        dataIndex: 'business_no',
        align: 'center',
    },
    {
        title: '流程名称',
        dataIndex: 'workflow_name',
        align: 'center',
    },
    {
        title: '主题',
        dataIndex: 'subject',
        align: 'center',
        ellipsis: true,
    },
    {
        title: '接收时间',
        dataIndex: 'create_order_time',
        align: 'center',
    },
];

const columnsHandled: ObjType[] = [
    {
        title: '序号',
        dataIndex: 'sort_num',
        align: 'center',
        width: 80,
    },
    {
        title: '单据编码',
        dataIndex: 'business_no',
        align: 'center',
    },
    {
        title: '流程名称',
        dataIndex: 'workflow_name',
        align: 'center',
    },
    {
        title: '主题',
        dataIndex: 'subject',
        align: 'center',
        ellipsis: true,
    },
    {
        title: '处理结果',
        dataIndex: 'node_state',
        align: 'center',
        // render: (text: number) => nodeState[text],
    },
    {
        title: '处理意见',
        dataIndex: 'suggestion_feedback',
        align: 'center',
    },
    {
        title: '接收时间',
        dataIndex: 'create_order_time',
        align: 'center',
    },
    {
        title: '完成时间',
        dataIndex: 'deal_time',
        align: 'center',
    },
];

export const columnsMap: ObjType = { todoHandle: columnsHandle, todoHandled: columnsHandled };