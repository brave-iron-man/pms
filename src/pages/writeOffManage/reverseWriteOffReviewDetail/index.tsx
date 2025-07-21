import React, { useEffect } from "react";
import DetailHeader from "@/components/detailHeader";
import { BaseButton } from "@/uiComponents";
import { Form } from "antd";
import DetailForm from "./detailForm";
import SubTitle from "@/components/subTitle";
import request, { apiMap } from "@/server";
import { writeOffManageStore } from "@/stores";
import dayjs from "dayjs";

const Index: React.FC = () => {
  const { reverseWriteOffReviewDetail } = writeOffManageStore;
  const [form] = Form.useForm();

  const detailData = async () => {
    try {
      const { data } = await request.get(
        apiMap.getWriteOffDetail + reverseWriteOffReviewDetail.ids[0]
      );
      const values = data.result[0];
      if (values) {
        form.setFieldsValue({
          application_code: values.p_cancelverification.application_code,
          sale_name: values.p_cancelverification.sale_name,
          dept_name: values.p_cancelverification.dept_name,
          verification_no: values.p_cancelverification.verification_no,
          cancel_contract_code:
            values.p_cancelverification.cancel_contract_code,
          cancel_customer_name:
            values.p_cancelverification.cancel_customer_name,
          cancel_contact_name: values.p_cancelverification.cancel_contact_name,
          cancel_invoice_no: values.p_cancelverification.cancel_invoice_no,
          cancel_receipt_no: values.p_cancelverification.cancel_receipt_no,
          cancel_amount: values.p_cancelverification.cancel_amount,
          verification_date: dayjs(
            values.p_cancelverification.verification_date
          ),
          is_redo: values.p_cancelverification.is_redo,
          redo_customer_name: values.p_cancelverification.redo_customer_name,
          redo_invoice_no: values.p_cancelverification.redo_invoice_no,
          redo_amount: values.p_cancelverification.redo_amount,
          redo_contract_code: values.p_cancelverification.redo_contract_code,
          reason: values.p_cancelverification.reason,
          redo_contact_name: values.p_cancelverification.redo_contact_name,
          operate_user_name: values.pl_operaterecord.operate_user_name,
          remark: values.p_cancelverification.remark,
          operate_time: values.pl_operaterecord.operate_time,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    detailData();
  }, [reverseWriteOffReviewDetail]);

  return (
    <div className="detail-container">
      <DetailHeader text="对账单审核详情">
        <BaseButton
          type="success"
          style={{ marginRight: "10px" }}
        >
          保存
        </BaseButton>
        <BaseButton type="cancel">提交</BaseButton>
      </DetailHeader>
      <SubTitle title={"详情信息"} />
      <DetailForm form={form} />
    </div>
  );
};

export default Index;
