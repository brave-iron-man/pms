type ApisMap = Record<string, string>;

// 接口地址
export const apiMap: ApisMap = {
  // ==========================================公共接口==============================================
  // ============================合同管理==============================
  getContractInfoList: "/pms/statement/getContractInfoList", // 获取合同信息列表
  getStatementInfoList: "/pms/statement/getStatementInfoList", // 待提交列表
  createStatement: "/pms/statement/createStatement", // 创建对账单
  getStatementSendInfoList: "/pms/statement/getStatementSendInfoList", // 已发送列表
  getStatementCode: "/pms/statement/getStatementCode", // 获取对账单编号
  saveStatement: "/pms/statement/saveStatement", //保存提交对账单
};
