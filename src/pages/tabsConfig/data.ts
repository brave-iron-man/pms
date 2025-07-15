export const componentTabs: ObjType = {
  mainConsole: "主控制台",
  billApplication: "对账单申请",
  billReview: "对账单审核",
  billReviewDetail: "对账单审核详情",
  billApplicationDetail: "对账单申请详情",
  contractData: "合同管理-合同数据",
  contractReturn: "合同管理-合同返还",
  reminderRecordList: "合同管理-催返记录表",
  creditAmountWriteOff: "信用管理-信用金额核销",
  creditAmountApply: "信用管理-信用金额申请",
  creditAmountApplyDetail: "信用管理-信用金额申请详情",
  creditAmountReview: "信用管理-信用金额审核",
  creditAmountShare: "信用管理-信用金额额度分配",
  groupCreditAmountLedger: "信用管理-课题组信用金额使用台账",
  reverseWriteOffApply: "核销管理-收款反核销申请",
};

export const componentSet: ObjType = import.meta.glob([
  "@/pages/contractManagement/*/index.tsx",
  "@/pages/bussinessLedger/*/index.tsx",
  "@/pages/addedValueManage/*/index.tsx",
  "@/pages/creditManage/*/index.tsx",
  "@/pages/writeOffManage/*/index.tsx",
  "@/pages/home/*/index.tsx",
]);
