import React, { useEffect, useState, useCallback, useRef } from "react";
import { message, FormInstance, Table } from "antd";
import { BaseModal } from "@/uiComponents";
import request, { apiMap } from "@/server";
import type { InputRef } from "antd";
import { columns } from "./data";
import { getColumnSearchProps } from "../../../utils";

interface Props {
  form: FormInstance;
  open: boolean;
  setOpen: (open: boolean) => void;
}
const Index = ({ open, setOpen, form }: Props) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
  const [dataSource, setDataSource] = useState<any>([]);
  const [resultData, setResultData] = useState<any>([]);

  useEffect(() => {
    open && getAdvanceContractData();
  }, [open]);

  const [searchData, setSearchData] = useState<any>({});
  const searchInputRef = useRef<InputRef>(null);

  useEffect(() => {
    let filteredData = dataSource;

    // 遍历searchData的每个字段
    Object.keys(searchData).forEach((key: string) => {
      const searchValue = searchData[key];
      if (searchValue && searchValue.trim() !== "") {
        filteredData = filteredData.filter((item: any) =>
          String(item[key])
            .toLowerCase()
            .includes(String(searchValue).toLowerCase())
        );
      }
    });

    setResultData(filteredData);
  }, [dataSource, searchData]);

  const defaultColumns = columns.map((node: any) => {
    if (node.dataIndex !== "sort_num") {
      return {
        ...node,
        ...getColumnSearchProps(
          node.dataIndex,
          searchData,
          setSearchData,
          searchInputRef
        )
      };
    } else return node;
  });

  // 获取垫款申请详情
  const getAdvanceContractData = async () => {
    setLoading(true);
    const { data, status, msg } = await request.post(
      apiMap.getAdvanceContractData,
      {
        sale_man_id: [form.getFieldValue("sale_man_id")]
      }
    );
    if (status.value !== 200) {
      message.error(msg);
    }
    setLoading(false);
    setDataSource(data.contractInfo || []);
    setResultData(data.contractInfo || []);
    setSearchData({});
    setSelectedRowKeys([]);
  };

  // 复选框事件
  const onSelectChange = useCallback(
    (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
      setSelectedRowKeys(selectedRowKeys);
      setSelectedRows(selectedRows);
    },
    []
  );

  const handleOk = async () => {
    if (!selectedRows.length) {
      message.warning("请选择要操作的数据！");
      return;
    }
    setOpen(false);
    form.setFieldsValue({
      ...form.getFieldsValue(),
      contract_code: selectedRows[0].contract_code,
      customer_name: selectedRows[0].customer_name,
      contact: selectedRows[0].contact,
      invoice_no: "",
      task_code: ""
    });
  };

  return (
    <BaseModal
      width={1200}
      title="合同列表"
      open={open}
      onCancel={() => setOpen(false)}
      onOk={handleOk}
    >
      <Table
        virtual={true}
        style={{ marginTop: "20px" }}
        rowKey="contract_code"
        columns={defaultColumns}
        loading={loading}
        dataSource={resultData}
        scroll={{ x: 1650, y: 600 }}
        rowSelection={{
          type: "radio",
          selectedRowKeys: selectedRowKeys,
          onChange: onSelectChange
        }}
        pagination={false}
      />
    </BaseModal>
  );
};
export default Index;
