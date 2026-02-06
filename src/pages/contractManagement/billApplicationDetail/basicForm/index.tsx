import React, { useEffect } from "react";
import {
  Form,
  Input,
  Row,
  Col,
  DatePicker,
  Select,
  FormInstance,
  InputNumber,
} from "antd";
import request, { apiMap } from "@/server";
import { contractManageStore } from "@/stores";
import dayjs from "dayjs";

interface ListDataType {
  invoiceInfo: ObjType[];
  contractInfo: ObjType[];
  proposalTaskInfo: ObjType[];
}
interface IProps {
  form: FormInstance;
  resultList: ListDataType;
}

const dimOptions = [
  { value: 0, label: "开题日期" },
  { value: 1, label: "结题日期" },
  { value: 2, label: "收样日期" },
  { value: 3, label: "合同生效日期" },
];

const Index: React.FC<IProps> = (props) => {
  const { form, resultList } = props;
  const { billApplicationDetail } = contractManageStore;
  const getStatementCode = async () => {
    try {
      const { data, status } = await request.get(apiMap.getStatementCode);
      if (status.value === 200) {
        form.setFieldsValue({
          statement_code: data.statementCode,
          build_date: dayjs(new Date()),
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (billApplicationDetail.type === "create") {
      getStatementCode();
    }
  }, [billApplicationDetail]);

  useEffect(() => {
    const {
      totalContractMoney,
      totalInvoiceMoney,
      totalReceiveMoney,
      totalOpeningMoney,
      totalClosedMoney,
      receiveTotalInvoiceMoney,
      receiveTotalOpeningMoney,
      receiveTotalClosingMoney,
    } = resultList.contractInfo.reduce(
      (acc, item) => ({
        totalContractMoney:
          acc.totalContractMoney + (Number(item.total_amount) || 0),
        totalInvoiceMoney:
          acc.totalInvoiceMoney + (Number(item.invoiced_amount) || 0),
        totalReceiveMoney:
          acc.totalReceiveMoney + (Number(item.total_collected_amount) || 0),
        totalOpeningMoney:
          acc.totalOpeningMoney + (Number(item.proposed_amount) || 0),
        totalClosedMoney:
          acc.totalClosedMoney + (Number(item.completed_amount) || 0),
        receiveTotalInvoiceMoney:
          acc.receiveTotalInvoiceMoney + (Number(item.invoice_rec_amount) || 0),
        receiveTotalOpeningMoney:
          acc.receiveTotalOpeningMoney +
          (Number(item.proposal_rec_amount) || 0),
        receiveTotalClosingMoney:
          acc.receiveTotalClosingMoney +
          (Number(item.completed_rec_amount) || 0),
      }),
      {
        totalContractMoney: 0,
        totalInvoiceMoney: 0,
        totalReceiveMoney: 0,
        totalOpeningMoney: 0,
        totalClosedMoney: 0,
        receiveTotalInvoiceMoney: 0,
        receiveTotalOpeningMoney: 0,
        receiveTotalClosingMoney: 0,
      }
    );
    form.setFieldsValue({
      total_contract_money: +totalContractMoney || 0,
      total_invoice_money: +totalInvoiceMoney || 0,
      total_receive_money: +totalReceiveMoney || 0,
      total_opening_money: +totalOpeningMoney || 0,
      total_closed_money: +totalClosedMoney || 0,
      receive_total_invoice_money: +receiveTotalInvoiceMoney || 0,
      receive_total_opening_money: +receiveTotalOpeningMoney || 0,
      receive_total_closing_money: +receiveTotalClosingMoney || 0,
    });
  }, [resultList]);

  return (
    <Form
      form={form}
      style={{ padding: "20px" }}
      layout="vertical"
    >
      <Row>
        <Col span={5}>
          <Form.Item
            label="对账单编号"
            name="statement_code"
          >
            <Input
              placeholder="请输入对账单编号"
              disabled
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="生成日期"
            name="build_date"
            rules={[{ required: true, message: "请选择生成日期" }]}
          >
            <DatePicker
              placeholder="请选择生成日期"
              format={"YYYY/MM/DD"}
              style={{ width: "100%" }}
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="对账维度"
            name="dimension"
            rules={[{ required: true, message: "请选择对账维度" }]}
          >
            <Select
              options={dimOptions}
              placeholder="请选择对账维度"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="对账起始日期"
            name="reconcile_start"
            rules={[{ required: true, message: "请选择对账起始日期" }]}
            dependencies={["reconcile_end"]}
            shouldUpdate={(prevValues: any, currentValues) =>
              prevValues.reconcile_start !== currentValues.reconcile_start ||
              prevValues.reconcile_end !== currentValues.reconcile_end
            }
          >
            <DatePicker
              placeholder="请输入对账起始日期"
              format={"YYYY/MM/DD"}
              style={{ width: "100%" }}
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>

        <Col span={5}>
          <Form.Item
            label="对账截止日期"
            name="reconcile_end"
            dependencies={["reconcile_start"]}
            shouldUpdate={(prevValues: any, currentValues) =>
              prevValues.reconcile_end !== currentValues.reconcile_end ||
              prevValues.reconcile_start !== currentValues.reconcile_start
            }
            rules={[
              { required: true, message: "请选择对账截止日期" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  const startDate = getFieldValue("reconcile_start");
                  if (!value || !startDate) {
                    return Promise.resolve();
                  }
                  if (
                    value.isAfter(startDate) ||
                    value.isSame(startDate, "day")
                  ) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error("对账截止日期不能小于对账起始日期")
                  );
                },
              }),
            ]}
          >
            <DatePicker
              placeholder="请选择对账截止日期"
              format={"YYYY/MM/DD"}
              disabled={billApplicationDetail.type === "view"}
              style={{ width: "100%" }}
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="客户姓名"
            name="contact_name"
            rules={[{ required: true, message: "请输入客户姓名!" }]}
          >
            <Input
              placeholder="请输入客户姓名"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="客户电话"
            name="contact_mobile"
            rules={[{ required: true, message: "请输入客户电话!" }]}
          >
            <Input
              placeholder="请输入客户电话"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="客户邮箱"
            name="contact_email"
            rules={[{ required: true, message: "请输入客户邮箱!" }]}
          >
            <Input
              placeholder="请输入客户邮箱"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>

        <Col span={5}>
          <Form.Item
            label="销售姓名"
            name="sale_name"
            rules={[{ required: true, message: "请输入销售姓名!" }]}
          >
            <Input
              placeholder="请输入销售姓名"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="合同总金额"
            name="total_contract_money"
          >
            <InputNumber
              style={{ width: "100%" }}
              placeholder="请输入销售总金额"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>
        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="开票总金额"
            name="total_invoice_money"
          >
            <InputNumber
              style={{ width: "100%" }}
              placeholder="请输入开票总金额"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>
        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="收款总金额"
            name="total_receive_money"
          >
            <InputNumber
              style={{ width: "100%" }}
              placeholder="请输入收款总金额"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>

        <Col span={5}>
          <Form.Item
            label="开题总金额"
            name="total_opening_money"
          >
            <InputNumber
              style={{ width: "100%" }}
              placeholder="请输入开题总金额"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>

        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="结题总金额"
            name="total_closed_money"
          >
            <InputNumber
              style={{ width: "100%" }}
              placeholder="请输入结题总金额"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>
        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="开票应收总金额"
            name="receive_total_invoice_money"
          >
            <InputNumber
              style={{ width: "100%" }}
              placeholder="请输入开票应收总金额"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>
        <Col
          span={5}
          offset={1}
        >
          <Form.Item
            label="开题应收总金额"
            name="receive_total_opening_money"
          >
            <InputNumber
              style={{ width: "100%" }}
              placeholder="请输入开题应收总金额"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>
        <Col span={5}>
          <Form.Item
            label="结题应收总金额"
            name="receive_total_closing_money"
          >
            <InputNumber
              style={{ width: "100%" }}
              placeholder="请输入结题应收总金额"
              disabled={billApplicationDetail.type === "view"}
            />
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
};

export default Index;
