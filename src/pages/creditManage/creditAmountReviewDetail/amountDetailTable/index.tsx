import React from "react";
import style from "./index.module.scss";
interface IProps {
  creditInfo: ObjType;
  type: 0 | 1 | 2;
}
const Index: React.FC<IProps> = (props) => {
  const { creditInfo, type } = props;

  const { groupCreditDetail, saleCreditDetail } = creditInfo;

  const TABLE_MAP = {
    0: "销售使用中开题信用金额",
    1: "销售使用中分析结果释放信用金额",
    2: "销售使用中原始数据释放信用金额",
  };

  return (
    <table className={style.tableBox}>
      <thead>
        <tr>
          <th></th>
          <th>{TABLE_MAP[type]}</th>
          <th>平均核销周期/天</th>
          <th>已逾期信用金额</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>销售</td>
          <td>{saleCreditDetail?.exec_credit_quota || "0.00"}</td>
          <td>{0}</td>
          <td>{saleCreditDetail?.delinquent_credit_quota || "0.00"}</td>
        </tr>
        <tr>
          <td>课题组</td>
          <td>{groupCreditDetail?.exec_credit_quota || "0.00"}</td>
          <td>{0}</td>
          <td>{groupCreditDetail?.delinquent_credit_quota || "0.00"}</td>
        </tr>
      </tbody>
    </table>
  );
};

export default Index;
