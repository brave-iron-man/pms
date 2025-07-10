import React, { useState, useEffect } from "react";
import DetailHeader from "@/components/detailHeader";
import SubTitle from "@/components/subTitle";
import BasicForm from "./basicForm";
import ContractList from "./contractList";
import { Form } from "antd";
import InvoiceVerification from "./invoiceVerification";
import ProposList from "./proposList";
import request, { apiMap } from "@/server";
import { observer } from "mobx-react-lite";
import SubmitButtonModal from "./submitButtonModal";
import { contractManageStore } from "@/stores";
import { toJS } from "mobx";

export interface ListDataType {
  invoiceInfo: ObjType[];
  contractInfo: ObjType[];
  proposalTaskInfo: ObjType[];
}

const Index = () => {
  const { billReviewDetail } = contractManageStore;
  const [reviewData, setReviewData] = useState<ListDataType>();
  const [form] = Form.useForm();
  const [listData, setListData] = useState<ListDataType>({
    invoiceInfo: [],
    contractInfo: [],
    proposalTaskInfo: [],
  });
  const [resultList, setResultList] = useState<ListDataType>({
    invoiceInfo: [],
    contractInfo: [],
    proposalTaskInfo: [],
  });

  const previewBill = async () => {
    try {
      const { status, data } = await request.get(apiMap.getViewStatementInfo, {
        record_id: toJS(billReviewDetail).ids[0],
      });
      if (status.value === 200) {
        console.log(data);
        // setListData(data);
        // setResultList(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    previewBill();
  }, [billReviewDetail]);

  return (
    <div className="detail-container">
      <DetailHeader text="对账单审核详情">
        <SubmitButtonModal
          form={form}
          resultList={resultList}
          type={"save"}
        />
        <SubmitButtonModal
          form={form}
          resultList={resultList}
          type={"submit"}
        />
      </DetailHeader>
      <SubTitle title={"基本信息"} />
      <BasicForm
        form={form}
        resultList={resultList}
      />
      <SubTitle title={"合同列表"} />
      <ContractList
        listData={listData}
        setResultList={setResultList}
      />
      <SubTitle title={"发票核销列表"} />
      <InvoiceVerification
        resultList={resultList}
        setResultList={setResultList}
      />
      <SubTitle title={"合同开题列表"} />
      <ProposList
        resultList={resultList}
        setResultList={setResultList}
      />
    </div>
  );
};

export default observer(Index);
