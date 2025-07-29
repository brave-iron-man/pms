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
    disabled: boolean
    type: string; // create-创建、apply-申请、review-审核
    list?: () => void;
}

class ReceivableManage {
    receivableData: ReceivableData = {
        ids: [],
        type: 'invoice',
        activeKey: '0'
    };

    badDebtApply: BadDebtApply = {
        id: '',
        type: 'apply',
        disabled: false,
    };

    badDebtReview: BadDebtApply = {
        id: '',
        type: 'review',
        disabled: false,
    };

    constructor() {
        makeAutoObservable(this);
        makePersistable(this, {
            name: "receivableManageStore",
            properties: [
                "receivableData",
                "badDebtApply",
                "badDebtReview",
            ],
            storage: window.sessionStorage,
            stringify: true,
        });
    }

    setReceivableData = (data: ReceivableData) => {
        this.receivableData = data;
    };
    setBadDebtApply = (data: BadDebtApply) => {
        this.badDebtApply = data;
    };
    setBadDebtReview = (data: BadDebtApply) => {
        this.badDebtReview = data;
    };
}

const receivableManageStore = new ReceivableManage();

export default receivableManageStore;
