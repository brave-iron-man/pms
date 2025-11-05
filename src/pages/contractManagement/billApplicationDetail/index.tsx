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
import { getPermission } from "@/utils/tools";

export interface ListDataType {
  invoiceInfo: ObjType[];
  contractInfo: ObjType[];
  proposalTaskInfo: ObjType[];
}

const Index = () => {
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
  const { billApplicationDetail } = contractManageStore;
  const createBill = async () => {
    try {
      const { status, data } = await request.post(apiMap.createStatement, {
        ids: billApplicationDetail.ids,
      });
      if (status.value === 200) {
        setListData(data);
        setResultList(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    createBill();
    if (billApplicationDetail.listData.length === 1) {
      // form.setFieldsValue({
      //   contact_name:billApplicationDetail.listData[0].customer_name,
      //   contact_mobile: billApplicationDetail.listData[0].contact_mobile,
      //   contact_email: billApplicationDetail.listData[0].,
      // })
    }
  }, [billApplicationDetail]);

  return (
    <div className="detail-container">
      <DetailHeader text="对账单申请详情">
        {getPermission("pms_business_contract_apply_save") && (
          <SubmitButtonModal
            form={form}
            resultList={resultList}
            type={"save"}
          />
        )}
        {getPermission("pms_business_contract_apply_submit") && (
          <SubmitButtonModal
            form={form}
            resultList={resultList}
            type={"submit"}
          />
        )}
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
