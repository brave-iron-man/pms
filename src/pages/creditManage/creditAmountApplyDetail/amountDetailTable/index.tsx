import React from "react";
import style from "./index.module.scss";

const Index: React.FC = () => {
  return (
    <table className={style.tableBox}>
      <thead>
        <tr>
          <th></th>
          <th>使用中开题信用金额</th>
          <th>平均核销周期/天</th>
          <th>已逾期信用金额</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>销售</td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <td>课题组</td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
      </tbody>
    </table>
  );
};

export default Index;
