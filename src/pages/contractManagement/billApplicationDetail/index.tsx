import React, { useState, useEffect } from "react";
import DetailHeader from "@/components/detailHeader";
import { BaseButton } from "@/uiComponents";
import SubTitle from "@/components/subTitle";
import BasicForm from "./basicForm";
import ContractList from "./contractList";
import InvoiceVerification from "./invoiceVerification";
import request, { apiMap } from "@/server";
import { contractManageStore } from "@/stores";

export interface ListDataType {
  invoiceInfo: ObjType[];
  contractInfo: ObjType[];
  proposalTaskInfo: ObjType[];
}

const Index = () => {
  const [listData, setListData] = useState<ListDataType>({
    invoiceInfo: [],
    contractInfo: [],
    proposalTaskInfo: [],
  });

  const { billApplicationDetail } = contractManageStore;
  const createBill = async () => {
    try {
      const { status, data } = await request.post(apiMap.createStatement, {
        ids: billApplicationDetail.ids,
      });
      if (status.value === 200) {
        setListData(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    createBill();
  }, [billApplicationDetail]);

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
      <ContractList
        listData={listData}
        setListData={setListData}
      />
      <SubTitle title={"发票核销列表"} />
      <InvoiceVerification />
      <SubTitle title={"合同开题列表"} />
      <InvoiceVerification />
    </div>
  );
};

export default Index;
