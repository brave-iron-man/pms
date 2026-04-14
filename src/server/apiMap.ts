type ApisMap = Record<string, string>;

// 接口地址
export const apiMap: ApisMap = {
  // ==========================================公共接口==============================================
  logout: "/auth/apiAuth/logout/", // /auth/apiAuth/logout/{id}-登出接口
  userListByName: "/system/sysUser/userListByName", // 根据用户姓名查询用户列表
  getPermsRootNodeName: "/auth/apiAuth/getPerms/", // /auth/apiAuth/getPerms/{rootNodeName} 获取指定系统权限列表
  getUerListByDeptNo: "/system/sysUser/userListByDeptNo", // 查询指定部门下的用户列表2
  getOrderListDetail: "/css/SampleList/detail/", //{id} 订单列表详情接口
  getHisContractData: "/css/GroupMange/getHisContractData", // 分组表获取历史项目
  getHisSampleData: "/css/GroupMange/getHisSampleData",
  // ==========================================合同管理==============================
  // ==========================================对账单申请============================
  getContractInfoList: "/pms/statement/getContractInfoList", // 获取合同信息列表
  getStatementInfoList: "/pms/statement/getStatementInfoList", // 待提交列表
  createStatement: "/pms/statement/createStatement", // 创建对账单
  getStatementSendInfoList: "/pms/statement/getStatementSendInfoList", // 已发送列表
  getStatementCode: "/pms/statement/getStatementCode", // 获取对账单编号
  saveStatement: "/pms/statement/saveStatement", //保存提交对账单
  retract: "/pms/statement/retract", // 已提交，撤回
  viewStatement: "/pms/statement/viewStatement", // 预览对账单
  exportForExcel: "/pms/statement/exportForExcel", // 导出对账单
  retractBack: "/pms/statement/retract", // 待审核-退回
  approval: "/pms/statement/approval", // 待审核-审核
  submitStatement: "/pms/statement/submitStatement", // 待提交-提交
  delStatement: "/pms/statement/delStatement", // 删除合同数据
  getStatementDetail: "/pms/statement/getStatementDetail", // 获取合同数据详情
  // ================================合同数据==============================
  contractList: "/pms/contract/page", // 商务-合同管理-合同数据-合同列表
  contractListExport: "/pms/contract/export", // 商务-合同管理-合同数据-合同列表导出
  contractDeatil: "/pms/contract/detail/", // {contractCode} 商务-合同管理-合同数据-合同详情
  contractOpen: "/pms/contract/open", // 商务-合同管理-合同数据-启用合同
  contractClose: "/pms/contract/close", // 商务-合同管理-合同数据-关闭合同
  contractFreeze: "/pms/contract/freeze", // 商务-合同管理-合同数据-冻结合同
  contractFile: "/pms/contract/file", // 商务-合同管理-合同数据-归档合同
  getContractDTO: "/pms/contract/getContractDTO", // 商务-合同管理-合同数据-获取合同信息-发送邮件用
  contractDown: "/pms/contract/down", // 商务-合同管理-合同数据-下载合同附件word
  contractReturnList: "/pms/contractReturn/page", // 商务-合同管理-合同返还列表
  contractReturnListExport: "/pms/contractReturn/export", // 商务-合同管理-合同返还列表-导出
  contractConfirmReturn: "/pms/contractReturn/return", // 商务-合同管理-合同返还-确认返还合同
  contractNotReturn: "/pms/contractReturn/noReturn", // 商务-合同管理-合同返还-确认不返还合同
  contractReturnUrge: "/pms/contractReturn/urge", // 商务-合同管理-合同返还-合同催返
  contractReturnBack: "/pms/contractReturn/returnBack", // 商务-合同管理-合同返还-合同 已返还&无需返还 退回
  contractRecordPage: "/pms/contractReturn/recordPage", // 商务-合同管理-催返记录表-合同催返记录列表
  contractRecordPageExport: "/pms/contractReturn/recordExport", // 商务-合同管理-催返记录表-合同催返记录列表--导出

  preSave: "/pms/email/preSave", // 商务-合同管理-合同数据-组装具体数据信息预览or发送
  getEmailData: "/pms/email/getData/", // /pms/email/getData/{biz_src}/{id} 商务-合同管理-合同数据-获取具体数据信息
  sendEmail: "/pms/email/sendEmail", // 商务-合同管理-合同数据-发送邮件接口
  listmodel: "/system/emailmodel/listmodel", // 邮件模板-列表查询
  emailPreview: "/system/emailmodel/viewmodel/", // /system/emailmodel/viewmodel/{id} 邮件模板-预览
  listtester: "/lib/schedule/listtester/", //  微生物提取检测派单-预派单-实验员列表 {platform}

  uploadFile: "/sample/common/uploadFile/", // /sample/common/uploadFile/{folder}-通用-上传单个文件
  uploadFiles: "/sample/common/uploadFiles/", // /sample/common/uploadFiles/{folder} 通用-上传多个文件
  deletefile: "/sample/common/deletefile/", // 通用附件删除接口

  addValueDataList: "/pms/increment/page", // 增值管理-增值数据-增值数据列表
  addValueDataListExport: "/pms/increment/export", // 增值管理-增值数据-增值数据列表--导出
  applyPage: "/pms/increment/applyPage", // 增值管理-增值启用申请-增值申请列表
  applyPageExport: "/pms/increment/applyExport", // 增值管理-增值启用申请-增值申请列表--导出
  getContractData: "/pms/increment/getContractData", // 增值管理-增值启用申请-获取合同数据
  addValueApplySave: "/pms/increment/save", // 增值管理-增值启用申请-保存增值申请单
  addValueApplySubmit: "/pms/increment/submit", // 增值管理-增值启用申请-提交增值申请单
  addValueApplyDelete: "/pms/increment/delete", // 增值管理-增值启用申请-删除增值申请单
  addValueApplyRetract: "/pms/increment/retract", // 增值管理-增值启用申请-撤回增值申请单
  addValueCheck: "/pms/increment/check", // 增值管理-增值启用审核-审核增值申请单
  addValueApplyDetail: "/pms/increment/detail/", // /pms/increment/detail/{id}增值管理-增值启用申请-获取保存的申请单信息
  addValueCheckBack: "/pms/increment/back", // 增值管理-增值启用审核-退回增值申请单

  // ==========================================信用管理===========================================
  // =====================================信用金额申请=====================================
  getApplyCreditTaskList: "/pms/credit/getApplyCreditTaskList", // 查询待处理申请单列表
  submitCreditTask: "/pms/credit/submitCreditTask", // 查询待处理-提交
  delCreditTask: "/pms/credit/delCreditTask", // 待处理-删除
  getCreditTaskList: "/pms/credit/getCreditTaskList", // 已处理列表
  creditRetract: "/pms/credit/retract", // 撤回
  getTaskDetailInfo: "/pms/credit/getTaskDetailInfo", // 信用金任务单明细
  saveCreditTask: "/pms/credit/saveCreditTask", // 保存 提交
  getEmployeeInfo: "/system/sysUser/userListById", // 获取销售信息
  getCreditTaskCode: "/pms/credit/getCreditTaskCode", // 获取信用申请单编号
  getDepartmentInfo: "/pms/credit/getDepartmentInfo", // 获取部门信息
  getStorageCodeInfo: "/pms/credit/getStorageCodeInfo", // 获取入库单号
  getProposalCodeInfo: "/pms/credit/getProposalCodeInfo", // 获取开题单号
  getContractInfoListByStorageCode:
    "/pms/credit/getContractInfoListByStorageCode", // 根据入库单号获取合同信息
  getContractInfoListByProposalCode:
    "/pms/credit/getContractInfoListByProposalCode", // 根据开题单号获取合同信息
  getCreditApplyInfo: "/pms/credit/getCreditApplyInfo", // 开题信用金申请填充信息
  // =====================================信用金额审核======================================
  creditApproval: "/pms/credit/approval", // 审核通过
  // =====================================信用金额核销======================================
  getVerifyCreditTaskList: "/pms/credit/getVerifyCreditTaskList", // 获取待核销任务列表
  // =====================================信用金金额分配====================================
  getCreditPoolInfo: "/pms/credit/getCreditPoolInfo", // 查询信用金金额分配
  // ======================================核销管理=========================================
  writeOffApplyList: "/pms/verification/list/", // {tag}
  writeOffApplyDelete: "/pms/verification/delete", // 删除核销申请
  submitFromList: "/pms/verification/submitFromList", // 申请单提交(列表页)
  unsubmit: "/pms/verification/unsubmit", // 申请单撤回
  writeOffReview: "/pms/verification/audit", // 申请单审核
  getWriteOffDetail: "/pms/verification/detail/", // {id} 获取申请单详情
  getContractBySalesman: "/pms/verification/getContractBySalesman", // 根据销售员查询合同
  getInvoiceByContract: "/pms/verification/getInvoiceByContract", // 根据合同查发票
  getVerificationBySalesman: "/pms/verification/getVerificationBySalesman", // 根据销售员查询核销单
  writeOffDetailSubmit: "/pms/verification/submit", // 申请单提交(详情页)
  writeOffDetailSave: "/pms/verification/save", // 申请单保存(详情页)
  getCreditLedger: "/pms/credit/getCreditLedger", // 信用金额使用台账

  receivableDataList: "/pms/receivable/list/", // /pms/receivable/list/{tag} 应收管理-获取应收数据列表
  receivableDataListExport: "/pms/receivable/export/", // /pms/receivable/export/{tag} 应收管理-获取应收数据列表导出
  receivableDataContractList: "/pms/receivable/getContractList", //  应收管理-应收详情-获取合同列表
  receivableDataInvoiceList: "/pms/receivable/getInvoiceList", //  应收管理-应收详情-获取发票列表
  receivableDataProjectList: "/pms/receivable/getProjectList", //  应收管理-应收详情-获取项目列表
  receivableDataDetailExport: "/pms/receivable/exportDetail/", // /pms/receivable/exportDetail/{tag} 应收管理-导出应收详情
  receivableDataSubmit: "/pms/receivable/submit", // 应收详情-提交
  badDebtApplySave: "/pms/baddebt/save", // 应收管理-申请单保存
  badDebtApplySubmit: "/pms/baddebt/submit", // 应收管理-申请单提交(详情页)
  badDebtApplyListSubmit: "/pms/baddebt/submitFromList", // 应收管理-申请单提交(列表页)
  badDebtApplyListDelete: "/pms/baddebt/delete", // 应收管理-申请单删除
  badDebtApplyListWithdraw: "/pms/baddebt/unsubmit", // 应收管理-申请单撤回
  badDebtAuditDetail: "/pms/baddebt/audit", // 应收管理-申请单审批(详情页)
  badDebtAuditList: "/pms/baddebt/auditFromList", // 应收管理-申请单审批(列表页)
  badDebtApplyAuditList: "/pms/baddebt/list/", // /pms/baddebt/list/{tag} 应收管理-坏账申请和审核列表
  badDebtApplyAuditListExport: "/pms/baddebt/export/", // /pms/baddebt/export/{tag 应收管理-坏账申请和审核列表导出
  badDebtApplyDetail: "/pms/baddebt/detail/", // /pms/baddebt/detail/{id} 应收管理-获取申请单详情
  badDebtContractList: "/pms/baddebt/getContractList", // 应收管理-获取坏账项目列表
  badDebtInvoiceList: "/pms/baddebt/getInvoiceList", // 应收管理-获取坏账发票列表

  getAdvanceReceiptList: "/pms/advances/getReceiptList", // 预收管理-收款单数据列表
  getAdvanceReceiptListExport: "/pms/advances/exportReceiptList", // 预收管理-收款单据列表导出
  getAdvanceList: "/pms/advances/getAdvanceList", // 预收管理-垫款认领申请、审核列表查询
  getAdvanceListExport: "/pms/advances/exportAdvanceList", // 预收管理-垫款认领申请、审核列表导出
  getAdvanceReceiptData: "/pms/advances/getReceiptData", // 预收管理-获取收款单信息
  getAdvanceContractData: "/pms/advances/getContractData", // 预收管理-获取合同信息
  getAdvanceIPData: "/pms/advances/getIPData", // 预收管理-获取绑定合同的发票、开提单信息
  getAdvanceApplySave: "/pms/advances/save", // 预收管理-保存垫款认领申请单
  getAdvanceApplySubmit: "/pms/advances/submit", // 预收管理-提交垫款认领申请单
  getAdvanceApplyDelete: "/pms/advances/delete", // 预收管理-删除垫款认领申请单
  getAdvanceApplyRetract: "/pms/advances/retract", // 预收管理-撤回垫款认领申请单
  getAdvanceApplyCheck: "/pms/advances/check", // 预收管理-审核垫款认领申请单
  getAdvanceApplyBack: "/pms/advances/back", // 预收管理-退回垫款认领申请单
  getAdvanceApplyDetail: "/pms/advances/detail/", // /pms/advances/detail/{id} 预收管理-获取保存的垫款认领申请单
  // ===========================开题任务=============================
  getOrderList: "/pms/proposal/getOrderList", // 项目订单-数据列查询
  copyOrderTask: "/pms/proposal/copyOrderTask", // 项目订单-复制开题任务
  delOrderTask: "/pms/proposal/delOrderTask", // 项目订单-删除开题任务
  acceptOrderTask: "/pms/proposal/acceptOrderTask", // 项目订单-接收开题任务
  excelOrderList: "/pms/proposal/excelOrderList", // 项目订单-导出
  nodeFlowList: "/pms/maindata/node/flow/list", // 节点流向
  // 开题任务-开题代办
  getProposalList: "/pms/proposal/getProposalList", // 开题代办-获取列表
  excelProposalList: "/pms/proposal/excelProposalList", // 开题代办
  finishProposalTask: "/pms/proposal/finishProposalTask", // 终止并结算开题单
  delProposalTask: "/pms/proposal/delProposalTask", // 删除开题单
  // 开题任务-开题汇总 同上
  copyToAnalysis: "/pms/proposal/copyToAnalysis", // 复制到分析代办
  // 委外订单
  outsourceOrderReviewList: "/pms/outsource/order/list/", // {tag} 获取委外订单审核列表
  exportOutsourceOrderReviewList: "/pms/outsource/order/export/", // {tag} 导出
  reviewOutsourceOrder: "/pms/outsource/order/audit", // 审核-委外订单
  outsourceUnitList: "/pms/maindata/outsource/list", // 获取外包单位列表
  deleteOutsourceOrder: "/pms/outsource/order/delete", // 删除-委外订单
  backOutsourceOrder: "/pms/outsource/order/back", // 退回-委外订单
  qualityList: "/pms/outsource/quality/list/", // {tag} 获取委外订单质检审核列表
  qualitySettle: "/pms/outsource/quality/complete", // 终止并结算委外订单
  qualityExamine: "/pms/outsource/quality/audit", // 审核-委外订单质检
  qualityExport: "/pms/outsource/quality/export/", //{tag} 导出-委外订单质检
  getEmailInfo: "/pms/outsource/quality/getEmailInfo", // 获取邮件信息
  getEmailInfoSend: "/pms/outsource/quality/send", // 发送邮件
  assignLibGroup: "/pms/outsource/order/assignLibGroup", // 转自产
  // 委外项目开题
  outsourceProjectProposalList: "/pms/outsource/proposal/list/", // {tag} 获取委外项目开题列表
  preOutsourceProposalList: "/pms/outsource/getPreProposalList", // 获取预开题列表
  copyOutsourceOrder: "/pms/outsource/proposal/copy", // 复制-委外项目开题
  outsourceTerminateSettle: "/pms/outsource/proposal/complete", // 终止并结算-委外项目开题
  outsourceProjectBack: "/pms/outsource/proposal/back", // 退回-委外项目开题
  exportOutsourceProjectProposalList: "/pms/outsource/proposal/export/", // {tag} 导出-委外项目开题
  excelOutsourcePreProposalList: "/pms/outsource/excelPreProposalList", // 项目开题-委外预开题到处
  // 项目开题
  proposalPage: "/pms/proposal/proposalPage", // 项目开题列表
  getPreProposalList: "/pms/proposal/getPreProposalList", // 获取预开题列表
  proposalPageExport: "/pms/proposal/proposalPageExport", // 项目开题列表--导出
  preProposalListExport: "/pms/proposal/excelPreProposalList", // 项目开题预列表--导出
  finishOrderTask: "/pms/proposal/finishOrderTask", // 项目开题-完成任务
  finishPreProposalTask: "/pms/proposal/finishPreProposalTask", // 项目开题-预开题终止
  backToProposalTask: "/pms/proposal/backToProposalTask", // 项目开题-预开题退回项目开题
  deleteOrderTask: "/pms/proposal/delPartOrderTask", // 项目开题-部分开题删除
  back2OrderTask: "/pms/proposal/back2OrderTask", // 从项目开题退回到项目订单
  projectPage: "/pms/proposal/projectPage", // 获取所有的子项列表
  changeProject: "/pms/proposal/changeProject", // 更改挂链项目
  addTag: "/pms/proposal/addTag", // 项目开题-添加标签
  cancelTag: "/pms/proposal/cancelTag", // 项目开题-取消标签
  outsourceAddTag: "/pms/outsource/addTag", // 委外开题-添加标签
  outsourceCancelTag: "/pms/outsource/cancelTag", // 委外开题-取消标签
  // 委外开题汇总
  outsourceProposalSumList: "/pms/outsource/proposal/listSum", // 获取委外开题汇总列表
  exportOutsourceProposalSumList: "/pms/outsource/proposal/exportSum", // 委外开题汇总列表--导出
  // 委外数据
  outsourceDataReturnList: "/pms/outsource/data/list/", // {tag} 委外数据返回列表
  exportOutsourceDataReturnList: "/pms/outsource/data/export/", // {tag} 导出委外数据返回列表
  finishOutsourceDataReturn: "/pms/outsource/data/complete", // 终止并结算-委外数据
  outsourceDataDetailSubmit: "/pms/outsource/data/submit", // 委外数据返回详情-提交
  outsourceDataBack: "/pms/outsource/data/back", // 退回-委外数据
  getLibGroupList: "/sample/reviewOrder/getLibGroupList", // 获取实验小组列表
  outsourceDataAudit: "/pms/outsource/data/audit", // 委外数据返回详情-审核
  // 委外对账单
  outsourceStatementList: "/pms/outsource/statement/list/", // {tag} 委外对账单列表
  exportOutsourceStatementList: "/pms/outsource/statement/export/", // {tag} 导出委外对账单列表
  submitOutsourceStatement: "/pms/outsource/statement/submit", // 委外对账单提交
  finishOutsourceStatement: "/pms/outsource/statement/complete", // 委外对账单-终止并结算
  backOutsourceStatement: "/pms/outsource/statement/back", // 退回-委外对账单
  changeOutsourceStatement: "/pms/outsource/statement/change", // 委外对账单-更改

  genProposalInfo: "/pms/proposal/genProposalInfo", // 开题管理-生成开题单信息
  getProposalInfo: "/pms/proposal/getProposalInfo", // 开题管理-获取开题单信息
  getAllSubprojectList: "/pms/proposal/projectPage", // 开题管理-获取所有的子项列表
  getProposalSampleList: "/pms/proposal/detailPage", // 开题管理-开题单样本信息列表
  getProposalSampleListExport: "/pms/proposal/detailPageExport/", // /pms/proposal/detailPageExport/{proposal_type} 开题管理-开题单样本信息列表--导出
  getDeleteProposalSampleList: "/pms/proposal/delDetailPage", // 开题管理-获取已经删除的开题样本信息
  deleteProposalSample: "/pms/proposal/delDetail", // 开题管理-删除开题样本信息
  addProposalSample: "/pms/proposal/addDetail", // 开题管理-添加已删除的开题样本
  importProposalSample: "/pms/proposal/importDetail", // 开题管理-导入开题样本信息
  mixProposalSample: "/pms/proposal/mixDetail", // 开题管理-混样
  disMixProposalSample: "/pms/proposal/disMixDetail", // 开题管理-拆样
  getProposalEmailInfo: "/pms/proposal/getProposalEmailInfo", // 开题管理-获取开题单邮件信息
  sendProposal: "/pms/proposal/sendProposal", // 开题管理-发送开题单
  batchUpdateDetail: "/pms/proposal/batchUpdateDetail", // 开题单详情-批量修改
  getLibIndexDetail: "/pms/proposal/getLibIndexDetail", // 开题单详情-获取子文库信息
  libIndexDetailExport: "/pms/proposal/libIndexDetailExport", // 子文库：开题单子文库下载
  updateLibIndexDetail: "/pms/proposal/updateLibIndexDetail", // 子文库：开题单子文库信息更新
  // 分析待办
  getAnalysisList: "/pms/analysis/getAnalysisList", // 分析待办（待处理）自产
  exportAnalysisList: "/pms/analysis/excelAnalysisList", // 导出分析列表
  finishAnalysisTask: "/pms/analysis/finishAnalysisTask", // 终止结算
  // 分组表
  groupOrderPage: "/pms/analysis/groupOrderPage", // 分组表-获取分组表列表
  exportGroupOrderList: "/pms/analysis/groupOrderExport", // 分组表-导出分组表列表
  getStorageCodesList: "/pms/analysis/orderList", // 入库单号
  saveGroupOrder: "/pms/analysis/saveGroupOrder", // 分组表-创建分组表
  removeGroupOrder: "/pms/analysis/removeGroupOrder", // 分组表-删除分组表
  cloudSystemList: "/pms/maindata/dict/list", // 云平台系统列表
  getGroupOrderNum: "/pms/analysis/getGroupOrderNum/", // 分组表-获取分组表数量
  groupManageDetail: "/css/GroupMange/detail/", // {id}分组表查看
  dictList: "/pms/maindata/dict/list", // 字典列表
  groupOrderCheck: "/pms/analysis/groupOrderCheck", // 分组表审核列表--审核
  groupMangeSave: "/css/GroupMange/save", // 分组表保存
  // 开题管理-异常处理
  analysisExceptionReview: "/pms/exception/analysis/audit", // 异常处理-分析异常审核
  exportAnalysisExceptionReviewList: "/pms/exception/analysis/export/", // {tag} 导出分析异常审核列表
  analysisExceptionTerminate: "/pms/exception/analysis/complete", // 终止并结算-分析异常
  submitProposal: "/pms/proposal/submitProposal", // 开题管理-提交开题单
  getDictList: "/pms/maindata/dict/list", // 获取字典数据列表
  getDelTaskCodeList: "/pms/proposal/delTaskCodeList/", // /pms/proposal/delTaskCodeList/{type} // 开题管理和委外项目开题-获取已经删除的开题单号信息
  getAllTaskCodeList: "/pms/proposal/allTaskCodeList/", // /pms/proposal/allTaskCodeList/{type} 项目开题、开题待办、委外项目开题-获取所有的开题单号信息
  checkOrderTask: "/pms/proposal/checkOrderTask", // 开题管理-项目开题-检查订单是否未全部勾选
  checkDetailProjectType: "/pms/proposal/checkDetailProjectType", // 开题管理-项目开题-查询开题单下样本 建库类型数量

  // 交付管理
  deliveryList: "/pms/delivery/list/", // {tag}交付管理-交付列表
  exportDeliveryList: "/pms/delivery/export/", // {tag}交付管理-导出
  analysisResultDelivery: "/pms/delivery/result", // 分析结果交付
  deliveryBack: "/pms/delivery/back", //交付 退回
  deferDelivery: "/pms/delivery/defer", // 暂缓交付
  allDelivery: "/pms/delivery/all", // 全部交付

  // 终止订单结算
  finishOrderSettleList: "/pms/settlement/getOrderList", // 终止并结算订单
  exportOrderSettleList: "/pms/settlement/excelOrderList", // 终止并结算订单--导出
  pauseOrderSettleList: "/pms/settlement/getProposalList", // 终止开题单结算
  exportPauseOrderSettleList: "/pms/settlement/excelProposalList", // 终止开题单结算--导出
  // 结算待办
  waitSettleList: "/pms/settlement/getProposalList", // 待结算 - 数据列
  exportWaitSettleList: "/pms/settlement/excelProposalList", // 待结算 - 数据列导出
  createSettleOrder: "/pms/settlement/generaSettlement", // 结算单生成
  getSettlementList: "/pms/settlement/getSettlementList", // 结算单列表
  excelSettlementList: "/pms/settlement/excelSettlementList", // 结算单列表导出
  settleConfirm: "/pms/settlement/settleConfirm", // 确认结算
  settleOrderBack: "pms/settlement/back", // 结算单退回
  // 结算单汇总
  getSettlementSummaryList: "/pms/settlement/getSettlementList", // 结算单汇总列表
  excelSettlementSummaryList: "/pms/settlement/excelSettlementList", // 导出结算单汇总列表
  // 结算单变更申请
  getSettlementChangeList: "/pms/settlement/getSettlementChangeList", // 结算单变更申请列表
  excelSettlementChangeList: "/pms/settlement/excelSettlementChangeList", // 导出结算单变更申请列表
  // 数据管理
  hardDiskList: "/pms/datamanage/disk/list/", // {tag} 硬盘管理-硬盘列表
  addStorage: "/pms/datamanage/disk/save", // 硬盘管理-新建入库
  exportHardDiskList: "/pms/datamanage/disk/export/", // {tag} 导出硬盘管理列表
  storageIn: "/pms/datamanage/disk/in", // 硬盘管理-确认入库
  hardDiskException: "/pms/datamanage/disk/exception", // 硬盘管理-硬盘异常
  // 数据管理-数据释放
  getDataReleaseList: "/pms/datamanage/release/list/", // {tag} 获取数据释放列表
  exportReleaseList: "/pms/datamanage/release/export/", // {tag} 导出数据释放列表
  addLink: "/pms/datamanage/release/link", // 数据释放-添加链接
  updateReleaseMethod: "/pms/datamanage/release/change", // 数据释放-变更释放方式
  releaseAgain: "/pms/datamanage/release/again", // 数据释放-重新释放
  getReleaseEmailInfo: "/pms/datamanage/release/getEmailInfo", // 数据管理-数据释放-获取数据释放邮件信息内容
  // 数据管理-数据拷贝
  dataCopyList: "/pms/datamanage/copy/list/", // {tag} 获取拷贝管理列表
  exportCopyList: "/pms/datamanage/copy/export/", // {tag} 导出拷贝管理列表
  getHardDiskList: "/pms/datamanage/copy/disk/", // {id} 获取硬盘列表
  submitWaitCopy: "/pms/datamanage/copy/submit", // 提交(待拷贝)
  submitCopying: "/pms/datamanage/copy/submit2", // 提交(拷贝中)
  hardDiskChange: "/pms/datamanage/copy/change", // 硬盘变更
  // 终止结算管理
  generaSettlement: "/pms/settlement/generaSettlement", // 结算待办-生成结算单
  settlementSubmit: "/pms/settlement/settlementSubmit", // 结算待办-提交
  settlementEmailSend: "/pms/settlement/emailSend", // 结算待办-邮件发送
  getSettlementEmailInfo: "/pms/settlement/getSettlementEmailInfo/", // /pms/settlement/getSettlementEmailInfo/{settlementCode} 获取结算单邮件信息内容
  getConclusionReportEmailInfo: "/pms/settlement/getConclusionReportEmailInfo/", // /settlement/getConclusionReportEmailInfo/{proposalTaskId} 获取结题报告邮件信息内容
  getSettlementDetailInfo: "/pms/settlement/getSettlementDetailInfo", // 结算待办-获取结算单明细信息
  getEmailSendRecord: "/pms/settlement/getEmailSendRecord", // 结算待办-邮件发送记录查询
  emailCallBack: "/pms/settlement/emailCallBack/", // pms/settlement/emailCallBack/{id}/{action} 结算待办-邮件回调接口,
  getProductList: "/pms/maindata/product/list", // 获取产品列表
  settleChangeSubmit: "/pms/settlement/settleChangeSubmit", // 结算单金额和产品变更提交
  checkSubmit: "/pms/settlement/checkSubmit", // 结算单金额和产品审核
  getSettlementChangeDetailList:
    "/pms/settlement/getSettlementChangeDetailList/", // pms/settlement/getSettlementChangeDetailList/{id} 变更产品和金额数据列查询
  settleChange: "/pms/settlement/settleChange", // 结算待办-结算变更
  datamanageGetEmailInfo: "/pms/datamanage/release/getEmailInfo", // 数据释放-获取邮件信息
  datamanageEmailSend: "/pms/datamanage/release/send", // 数据释放-发送邮件

  // 样品管理
  sampleSettlementList: "/pms/sampleopr/settlement/list/", // /pms/sampleopr/settlement/list/{tag} 获取样品结算列表
  sampleSettlementListExport: "/pms/sampleopr/settlement/export/", // /pms/sampleopr/settlement/export/{tag} 导出样品结算列表
  sampleSettlementCancel: "/pms/sampleopr/settlement/cancel", // 取消结算

  // ===========================销售中心=============================
  // 样品管理
  getSaleOrderList: "/pms/samplesale/order/list/", // {tag} 获取订单库列表
  saleOrderExport: "/pms/samplesale/order/export/", // {tag} 导出订单库列表
  reliefSubmit: "/pms/samplesale/order/relief/submit", // 提交费用减免申请单
  reliefDetail: "/pms/samplesale/order/relief/detail", // 获取费用减免申请单
  returnSample: "/sample/sampleLib/returnSample", // 返样, 部分返样(样本中心，销售中心)
  destroySample: "/sample/sampleLib/destroySample", // 销毁(样本中心，销售中心)
  delaySample: "/sample/sampleLib/delaySample", // 延期保存(销售中心)

  // 审批流
  workflowBusiness: "/workflow/workflowBusiness/fetchPendingTasks", // 查询待办流程
  fetchCompletedTasks: "/workflow/workflowBusiness/fetchCompletedTasks", // 查询已办流程
  workflowAudit: "/pms/workflow/audit", // 商务审批流 审批通过或驳回
  workflowNodePreview: "/workflow/workflowBusiness/details", // 审批流预览

  // 分析、实验异常审核
  exceptionList: "/pms/exception/lab/list/", // {tag} 获取实验异常审核列表
  exceptionExport: "/pms/exception/lab/export/", // {tag} 实验异常审核列表 导出
  exceptionAudit: "/pms/exception/lab/audit", // 实验异常审核-审核通过
  exceptionComplete: "/pms/exception/lab/complete", // 实验异常审核-终止并结算
  exceptionBack: "/pms/exception/lab/back", // 实验异常审核-退回

  exceptionAnalysisList: "/pms/exception/analysis/list/", // {tag} 获取分析异常审核列表
  exceptionAnalysisExport: "/pms/exception/analysis/export/", // {tag} 导出分析异常审核列表
  exceptionAnalysisAudit: "/pms/exception/analysis/audit", // 审核-分析异常
  exceptionAnalysisComplete: "/pms/exception/analysis/complete", // 终止并结算-分析异常
  exceptionAnalysisBack: "/pms/exception/analysis/back", // 退回-分析异常

  // 开题汇总
  getSaleProposalList: "/pms/proposal/getSaleProposalList", // 获取开题汇总订单列表
  excelSaleProposalList: "/pms/proposal/excelSaleProposalList", // 导出开题汇总订单列表
  // 销售待办
  proposaltodo: "/pms/proposaltodo/getPage", // 销售待办列表
  proposaltodoExport: "/pms/proposaltodo/downloadExcel", // 销售待办列表导出
  proposaltodoDetail: "/pms/proposaltodo/detail/", // {id}销售待办详情
  proposaltodoDeal: "/pms/proposaltodo/deal", // 销售待办处理
};
