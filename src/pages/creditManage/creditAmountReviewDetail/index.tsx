import React, { useEffect } from "react";
import { Form } from "antd";
import DetailHeader from "@/components/detailHeader";
import { BaseButton } from "@/uiComponents";
import SubTitle from "@/components/subTitle";
import ApplyForm from "./applyForm";
import ContractList from "./contractList";
import AmountDetailTable from "./amountDetailTable";
import { creditManageStore } from "@/stores";
import request, { apiMap } from "@/server";

const Index = () => {
  const [form] = Form.useForm();
  const { creditAmountApplyDetail } = creditManageStore;

  const getDetailData = async () => {
    try {
      const res = await request.post(apiMap.getTaskDetailInfo, {
        ids: creditAmountApplyDetail.ids,
        datas: {
          node: "apply",
          subNode: "pending",
        },
      });
      console.log(res);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getDetailData();
  }, [creditAmountApplyDetail]);

  return (
    <div className="detail-container">
      <DetailHeader text={"开题信用金额申请详情"}>
        <BaseButton
          type="success"
          icon={"icon-save"}
          style={{ marginRight: "10px" }}
        >
          保存
        </BaseButton>
        <BaseButton
          type="cancel"
          icon={"icon-submitc"}
        >
          提交
        </BaseButton>
      </DetailHeader>
      <SubTitle title={"申请内容"} />
      <ApplyForm form={form} />
      <SubTitle title={"合同列表"} />
      <ContractList />
      <SubTitle title={"开题信用金额明细"} />
      <AmountDetailTable />
    </div>
  );
};

export default Index;
