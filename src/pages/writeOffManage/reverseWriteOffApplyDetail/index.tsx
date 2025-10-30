import React, { useEffect, useState } from "react";
import DetailHeader from "@/components/detailHeader";
import { BaseButton } from "@/uiComponents";
import {
  Form,
  Input,
  Select,
  Row,
  Col,
  Upload,
  DatePicker,
  InputNumber,
  message,
} from "antd";
import SubTitle from "@/components/subTitle";
import { writeOffManageStore } from "@/stores";
import request, { apiMap } from "@/server";
import ContractCodeModal from "./contractCodeModal";
import InvoiceCodeModal from "./invoiceCodeModal";
import WriteOffCodeModal from "./writeOffCodeModal";
import { getItem } from "@/utils/tools";
import dayjs from "dayjs";
import { observer } from "mobx-react-lite";

const Index: React.FC = () => {
  const [form] = Form.useForm();
  const { reverseWriteOffApplyDetail } = writeOffManageStore;
  const [isRedo, setIsRedo] = useState<number>(0);
  const [codes, setCodes] = useState<string>("");
  const [targetSale, setTargetSale] = useState<ObjType>();
  const [userOptions, setUserOptions] = useState<OptionsType[]>([]);
  const [userData, setUserData] = useState<ObjType>([]);
  // 待提交 详情预览
  const detailData = async () => {
    try {
      const { data } = await request.get(
        apiMap.getWriteOffDetail + reverseWriteOffApplyDetail.ids[0]
      );
      const values = data.result[0];
      if (values) {
        // 使用可选链和空值合并操作符进行判空处理
        setTargetSale({
          id: targetSale?.id,
          sale_name: values.p_cancelverification?.sale_name || "",
        });
        setCodes(values.contract2?.contract_code || "");
        form.setFieldsValue({
          application_code: values.p_cancelverification?.application_code || "",
          sale_name: values.p_cancelverification?.sale_name || "",
          dept_name: values.p_cancelverification?.dept_name || "",
          verification_no: values.p_cancelverification?.verification_no || "",
          cancel_contract_code: values.m_contract?.contract_code || "",
          cancel_customer_name: values.m_customer?.name_cn || "",
          cancel_contact_name: values.m_contact?.name_cn || "",
          cancel_invoice_no: values.m_invoice?.invoice_no || "",
          cancel_receipt_no: values.m_verification?.receipt_no || "",
          verification_amount: values.m_verification?.verification_amount || 0,
          verification_date: values.m_verification?.verification_date
            ? dayjs(values.m_verification.verification_date)
            : null,
          cancel_amount: values.p_cancelverification?.cancel_amount || 0,
          reason: values.p_cancelverification?.reason || "",
          is_redo: values.p_cancelverification?.is_redo ?? 0,
          redo_contract_code: values.contract2?.contract_code || "",
          redo_customer_name: values.m_customer?.name_cn || "",
          redo_contact_name: values.contact2?.name_cn || "",
          redo_invoice_no: values.invoice2?.invoice_no || "",
          redo_amount: values.p_cancelverification?.redo_amount || 0,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const transTime = (time: Date) => {
    return dayjs(time).format("YYYY-MM-DD");
  };

  const saveForm = async () => {
    try {
      const data = await form.validateFields();
      console.log(data);
      const { status, msg } = await request.post(apiMap.writeOffDetailSave, {
        datas: {
          p_cancelverification: {
            ...data,
            id: reverseWriteOffApplyDetail.ids[0],
            verification_date: transTime(data.verification_date),
          },
        },
      });
      if (status.value === 200) {
        message.success("保存成功！");
      } else {
        message.error("保存失败:" + msg);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const submitForm = async () => {
    try {
      const data = await form.validateFields();
      const { status, msg } = await request.post(apiMap.writeOffDetailSubmit, {
        datas: {
          p_cancelverification: {
            ...data,
            id: reverseWriteOffApplyDetail.ids[0],
            verification_date: transTime(data.verification_date),
          },
        },
      });
      if (status.value === 200) {
        message.success("提交成功！");
      } else {
        message.error("提交失败:" + msg);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getUserList = async () => {
    try {
      const user = await getItem("userStore");
      const { data } = await request.post(apiMap.userListByName, {
        name: user.user_name,
      });
      const userOptions = data.map((item: ObjType) => {
        return {
          label: item.user_name,
          value: item.user_name,
        };
      });
      setUserData(data);
      setUserOptions(userOptions);
    } catch (error) {
      console.log(error);
    }
  };

  const saleChange = (name: string) => {
    const user = userData.find((item: ObjType) => item.user_name === name);
    setTargetSale({
      id: user.id,
      sale_name: user.user_name,
    });
  };

  const writeOffCodeChange = (code: string, info?: ObjType) => {
    form.setFieldsValue({
      cancel_contract_code: info?.contract_code,
      cancel_customer_name: info?.customer_unit,
      cancel_contact_name: info?.name_cn,
      cancel_invoice_no: info?.invoice_no,
      cancel_receipt_no: info?.receipt_no,
    });
  };

  useEffect(() => {
    if (reverseWriteOffApplyDetail.ids[0]) {
      detailData();
    } else {
      form.resetFields();
      form.setFieldsValue({
        is_redo: 0,
      });
      setCodes("");
      setTargetSale({});
    }
    getUserList();
  }, [reverseWriteOffApplyDetail.ids[0]]);

  return (
    <div className="detail-container">
      <DetailHeader text="对账单审核详情">
        <BaseButton
          type="success"
          icon="icon-save"
          onClick={saveForm}
          disabled={reverseWriteOffApplyDetail.type === "view"}
          style={{ marginRight: "10px" }}
        >
          保存
        </BaseButton>
        <BaseButton
          type="cancel"
          onClick={submitForm}
          disabled={reverseWriteOffApplyDetail.type === "view"}
          icon={"icon-submitc"}
        >
          提交
        </BaseButton>
      </DetailHeader>
      <SubTitle title={"详情信息"} />
      <Form
        form={form}
        style={{ margin: "20px" }}
        layout="vertical"
      >
        <Row>
          <Col span={4}>
            <Form.Item
              label="申请单号"
              name="application_code"
            >
              <Input
                disabled
                placeholder="系统自动生成"
              />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label={"所属销售"}
              name={"sale_name"}
              rules={[{ required: true, message: "请选择所属销售" }]}
            >
              <Select
                placeholder={"请选择所属销售"}
                disabled={reverseWriteOffApplyDetail.type === "view"}
                onChange={saleChange}
                options={userOptions}
              />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="用户部门"
              name="dept_name"
            >
              <Input
                disabled
                placeholder="系统自动带出"
              />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="核销单号"
              name="verification_no"
              rules={[{ required: true, message: "请选择核销单号" }]}
            >
              <WriteOffCodeModal
                sales={targetSale?.id}
                onChange={writeOffCodeChange}
                disabled={reverseWriteOffApplyDetail.type === "view"}
              />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="合同编号"
              name="cancel_contract_code"
            >
              <Input
                disabled
                placeholder="系统自动带出"
              />
            </Form.Item>
          </Col>

          <Col span={4}>
            <Form.Item
              label="客户单位"
              name="cancel_customer_name" // name_cn
            >
              <Input
                disabled
                placeholder="系统自动带出"
              />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="客户姓名"
              name="cancel_contact_name" // name_cn
            >
              <Input
                disabled
                placeholder="系统自动带出"
              />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="发票号"
              name="cancel_invoice_no"
            >
              <Input
                disabled
                placeholder="系统自动带出"
              />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="收款单号"
              name="cancel_receipt_no"
            >
              <Input
                disabled
                placeholder="系统自动带出"
              />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label={"原核销金额"}
              name={"verification_amount"}
            >
              <Input
                disabled={reverseWriteOffApplyDetail.type !== "add"}
                placeholder="请输入核销金额"
              />
            </Form.Item>
          </Col>

          <Col span={4}>
            <Form.Item
              label="核销日期"
              name="verification_date"
            >
              <DatePicker
                disabled={reverseWriteOffApplyDetail.type !== "add"}
                style={{ width: "100%" }}
                placeholder="请选择核销日期"
              />
            </Form.Item>
          </Col>

          <Col
            span={4}
            offset={1}
          >
            <Form.Item
              label="反核销金额"
              name="cancel_amount"
              rules={[{ required: true, message: "请输入核销金额" }]}
            >
              <Input
                disabled={reverseWriteOffApplyDetail.type !== "add"}
                placeholder="请输入反核销金额"
              />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item
              label="申请原因"
              name="reason"
              rules={[{ required: true, message: "请输入申请原因!" }]}
            >
              <Input.TextArea
                placeholder="请输入申请原因"
                disabled={reverseWriteOffApplyDetail.type === "view"}
              />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item
              label="附件"
              rules={[{ required: true, message: "请上传附件!" }]}
            >
              <Upload>
                <BaseButton
                  type={"cancel"}
                  icon={"icon-Upload"}
                >
                  上传附件
                </BaseButton>
              </Upload>
            </Form.Item>
          </Col>

          <Col span={4}>
            <Form.Item
              label="收款单再次核销"
              name={"is_redo"}
            >
              <Select
                style={{ width: "100%" }}
                disabled={reverseWriteOffApplyDetail.type === "view"}
                onChange={(value) => setIsRedo(value)}
                placeholder="请选择"
                options={[
                  {
                    label: "是",
                    value: 1,
                  },
                  {
                    label: "否",
                    value: 0,
                  },
                ]}
              />
            </Form.Item>
          </Col>
        </Row>
        {isRedo === 1 && (
          <Row>
            <Col span={4}>
              <Form.Item
                label="合同编号"
                name={"redo_contract_code"} // contract_code
                rules={[{ required: true, message: "请选择合同编号!" }]}
              >
                <ContractCodeModal
                  sales={targetSale?.sale_name}
                  onChange={(value: string) => setCodes(value)}
                  disabled={reverseWriteOffApplyDetail.type === "view"}
                />
              </Form.Item>
            </Col>

            <Col
              span={4}
              offset={1}
            >
              <Form.Item
                label="客户单位" // name_cn
                name={"redo_customer_name"}
              >
                <Input
                  placeholder="系统自动带出"
                  disabled={reverseWriteOffApplyDetail.type === "view"}
                />
              </Form.Item>
            </Col>

            <Col
              span={4}
              offset={1}
            >
              <Form.Item
                label="客户姓名" // name_cn
                name={"redo_contact_name"}
              >
                <Input
                  placeholder={"系统自动带出"}
                  disabled={reverseWriteOffApplyDetail.type === "view"}
                />
              </Form.Item>
            </Col>

            <Col
              span={4}
              offset={1}
            >
              <Form.Item
                label="发票号"
                name="redo_invoice_no"
                rules={[{ required: true, message: "请输入发票号!" }]}
              >
                <InvoiceCodeModal
                  codes={codes}
                  disabled={reverseWriteOffApplyDetail.type === "view"}
                />
              </Form.Item>
            </Col>

            <Col
              span={4}
              offset={1}
            >
              <Form.Item
                label="收款单号"
                name="cancel_receipt_no"
              >
                <Input
                  placeholder="系统自动带出"
                  disabled={reverseWriteOffApplyDetail.type === "view"}
                />
              </Form.Item>
            </Col>

            <Col span={4}>
              <Form.Item
                label="核销金额"
                name="redo_amount"
                rules={[{ required: true, message: "请输入核销金额!" }]}
              >
                <InputNumber
                  disabled={reverseWriteOffApplyDetail.type === "view"}
                  placeholder={"请输入核销金额"}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
          </Row>
        )}
      </Form>
    </div>
  );
};

export default observer(Index);
