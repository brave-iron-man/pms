import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";



interface ApplyData {
    name_cn?: string; // 收款单位
    part_b_company?: string; // 付款单位
    payment_date?: string; // 付款日期
    receipt_amount?: number; // 收款金额
    un_verification_amount?: number; // 未核销金额
    un_make_advances_amount?: number; // 未垫款金额
    receipt_no?: React.Key; // 收款单号
    remark?: string; // 收款单备注
    id?: string; // 申请单id
    // disabled?: boolean
    activeKey?: string;
    type: string; // receipt-收款创建、create-创建、apply-申请、review-审核
    workflow_node?: number; // 工作节点
    list?: () => void;
}


class AdvanceManage {
    receiptData: ApplyData = {
        type: 'receipt',
        name_cn: '',
        part_b_company: '',
        payment_date: '',
        receipt_amount: undefined,
        un_verification_amount: undefined,
        un_make_advances_amount: undefined,
        receipt_no: '',
        remark: '',
        activeKey: "-1",
    };
    advanceClaimApply: ApplyData = {
        id: '',
        type: 'apply',
        activeKey: "-1",
    };
    advanceClaimReview: ApplyData = {
        id: '',
        type: 'review',
        activeKey: "-1",
    };

    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "advanceManageStore",
            properties: [
                "receiptData",
                "advanceClaimApply",
                "advanceClaimReview",
            ],
            storage: window.sessionStorage,
            stringify: true,
        });
    }

    setReceiptData = (data: ApplyData) => {
        this.receiptData = data;
    };
    setAdvanceClaimApply = (data: ApplyData) => {
        this.advanceClaimApply = data;
    };
    setAdvanceClaimReview = (data: ApplyData) => {
        this.advanceClaimReview = data;
    };
}

const advanceManageStore = new AdvanceManage();

export default advanceManageStore;
