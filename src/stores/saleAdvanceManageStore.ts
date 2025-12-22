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


class SaleAdvanceManage {
    saleReceiptData: ApplyData = {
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
    saleAdvanceClaimApply: ApplyData = {
        id: '',
        type: 'apply',
        activeKey: "-1",
    };
    saleAdvanceClaimReview: ApplyData = {
        id: '',
        type: 'review',
        activeKey: "-1",
    };

    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "saleAdvanceManageStore",
            properties: [
                "saleReceiptData",
                "saleAdvanceClaimApply",
                "saleAdvanceClaimReview",
            ],
            storage: window.sessionStorage,
            stringify: true,
        });
    }

    setSaleReceiptData = (data: ApplyData) => {
        this.saleReceiptData = data;
    };
    setSaleAdvanceClaimApply = (data: ApplyData) => {
        this.saleAdvanceClaimApply = data;
    };
    setSaleAdvanceClaimReview = (data: ApplyData) => {
        this.saleAdvanceClaimReview = data;
    };
}

const saleAdvanceManageStore = new SaleAdvanceManage();

export default saleAdvanceManageStore;
