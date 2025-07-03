import React from "react";
import DetailHeader from "@/components/detailHeader";
import { BaseButton } from "@/uiComponents";
import SubTitle from "@/components/subTitle";
import BasicForm from "./basicForm";
import ContractList from "./contractList";
import InvoiceVerification from "./invoiceVerification";

const Index = () => {
  return (
    <div className="detail-container">
      <DetailHeader text="对账单申请详情">
        <BaseButton
          type="cancel"
          iconType="symbol"
          icon="icon-primer"
          style={{ marginRight: "10px" }}
        >
          保存
        </BaseButton>
        <BaseButton
          type="cancel"
          iconType="symbol"
          icon="icon-primer"
        >
          提交
        </BaseButton>
      </DetailHeader>
      <SubTitle title={"基本信息"} />
      <BasicForm />
      <SubTitle title={"合同列表"} />
      <ContractList />
      <SubTitle title={"发票核销列表"} />
      <InvoiceVerification />
      <SubTitle title={"合同开题列表"} />
      <InvoiceVerification />
    </div>
  );
};

export default Index;
