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
import dayjs from "dayjs";
import { toJS } from "mobx";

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

  // 创建对账单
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

  const getDetail = async () => {
    try {
      const { data, status } = await request.post(apiMap.getStatementDetail, {
        ids: billApplicationDetail.ids,
      });
      if (status.value === 200) {
        // 安全检查，确保data存在
        if (!data) {
          console.warn("获取到的数据为空");
          return;
        }

        const { baseInfo, ...rest } = data;

        // 安全检查，确保baseInfo存在
        if (baseInfo) {
          const {
            build_date,
            reconcile_start,
            reconcile_end,
            dimension,
            ...params
          } = baseInfo;

          // 准备表单数据，集中处理日期转换
          const formData: Record<string, any> = { ...params };

          // 安全地转换日期字段
          if (build_date) formData.build_date = dayjs(build_date);
          if (reconcile_start)
            formData.reconcile_start = dayjs(reconcile_start);
          if (reconcile_end) formData.reconcile_end = dayjs(reconcile_end);

          // 安全地处理dimension字段
          if (dimension) formData.dimension = dimension.value;

          form.setFieldsValue(formData);
        }

        setResultList(rest || {});
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const { type, listData } = billApplicationDetail;
    if (type === "create") {
      createBill();
      form.setFieldsValue({
        contact_name: listData![0].customer_name,
        contact_mobile: listData![0].mobile,
        contact_email: listData![0].email,
        sale_name: listData![0].sale_man,
      });
    }
    if (type === "view") {
      getDetail();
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
