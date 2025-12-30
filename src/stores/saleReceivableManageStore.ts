import { makeAutoObservable, observable } from "mobx";
import { makePersistable } from "mobx-persist-store";

interface ReceivableData {
    list?: () => void;
    activeKey: string
    ids: React.Key[];
    type: string; // invoice-催发票、payment-催回款
}

interface BadDebtApply {
    id?: string;
    activeKey: string
    type: string; // create-创建、apply-申请、review-审核
    workflow_node?: number; // 工作节点
    list?: () => void;
}

class SaleReceivableManage {
    saleReceivableData: ReceivableData = {
        ids: [],
        type: 'invoice',
        activeKey: '0'
    };

    saleBadDebtApply: BadDebtApply = {
        id: '',
        type: 'apply',
        activeKey: '0'
    };

    saleBadDebtReview: BadDebtApply = {
        id: '',
        type: 'review',
        activeKey: '0'
    };

    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "saleReceivableManageStore",
            properties: [
                "saleReceivableData",
                "saleBadDebtApply",
                "saleBadDebtReview",
            ],
            storage: window.sessionStorage,
            stringify: true,
        });
    }

    setSaleReceivableData = (data: ReceivableData) => {
        this.saleReceivableData = data;
    };
    setSaleBadDebtApply = (data: BadDebtApply) => {
        this.saleBadDebtApply = data;
    };
    setSaleBadDebtReview = (data: BadDebtApply) => {
        this.saleBadDebtReview = data;
    };
}

const saleReceivableManageStore = new SaleReceivableManage();

export default saleReceivableManageStore;
