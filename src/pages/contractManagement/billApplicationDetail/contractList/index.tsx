import React, { useEffect, useState } from "react";
import { Popconfirm, Table, TableProps } from "antd";
import { BaseButton } from "@/uiComponents";
import { EditableRow, EditableCell } from "../editableModule";
import "../styles/edittable.scss";
import { TableRowSelection } from "antd/es/table/interface";

interface DataType {
  key: number;
  contract_num: number;
  contract_date: number;
  contract_content: number;
  customer_unit: number;
  project_group: number;
  project_group_leader: number;
  customer_name: string;
  customer_unit2: number;
}

type ColumnTypes = Exclude<TableProps<DataType>["columns"], undefined>;
const Index = () => {
  const [dataSource, setDataSource] = useState<DataType[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [count, setCount] = useState(2);
  const handleDelete = () => {
    const newData = dataSource.filter(
      (item) => !selectedRowKeys.includes(item.key)
    );
    setDataSource(newData);
  };

  const defaultColumns: (ColumnTypes[number] & {
    editable?: boolean;
    dataIndex: string;
  })[] = [
    {
      title: "序号",
      dataIndex: "key",
      width: 50,
    },
    {
      title: "合同编号",
      dataIndex: "contract_num",
      width: 120,
      editable: true,
    },
    {
      title: "合同生效日期",
      dataIndex: "contract_date",
      editable: true,
    },
    {
      title: "合同服务内容",
      dataIndex: "contract_content",
      editable: true,
    },
    {
      title: "客户单位",
      dataIndex: "customer_unit",
      editable: true,
    },
    {
      title: "课题组",
      dataIndex: "project_group",
      editable: true,
    },
    {
      title: "课题组负责人",
      dataIndex: "project_group_leader",
      editable: true,
    },
    {
      title: "客户姓名",
      dataIndex: "customer_name",
      editable: true,
    },
    {
      title: "乙方单位名称",
      dataIndex: "customer_unit2",
      editable: true,
    },
    {
      title: "合同签约人",
      dataIndex: "contract_signer",
      editable: true,
    },
    {
      title: "乙方联系人",
      dataIndex: "customer_contact_person",
      editable: true,
    },
    {
      title: "所属大区",
      dataIndex: "belong_area",
      editable: true,
    },
    {
      title: "所属区域",
      dataIndex: "belong_area",
      editable: true,
    },
    {
      title: "合同金额",
      dataIndex: "contract_amount",
      editable: true,
    },
    {
      title: "已开票金额",
      dataIndex: "invoice_amount",
      editable: true,
    },
    {
      title: "已首款金额",
      dataIndex: "first_payment_amount",
      editable: true,
    },
    {
      title: "转出金额",
      dataIndex: "transfer_amount",
      editable: true,
    },
    {
      title: "转入金额",
      dataIndex: "enter_amount",
      editable: true,
    },
    {
      title: "总收款金额",
      dataIndex: "total_receipt_amount",
      editable: true,
    },
    {
      title: "增值总金额",
      dataIndex: "add_total_amount",
      editable: true,
    },
    {
      title: "已用增值金额",
      dataIndex: "used_add_amount",
      editable: true,
    },
    {
      title: "可用增值金额",
      dataIndex: "used_add_amount",
      editable: true,
    },
    {
      title: "已开题金额",
      dataIndex: "used_add_amount",
      editable: true,
    },
    {
      title: "已结题金额",
      dataIndex: "used_add_amount2",
      editable: true,
    },
    {
      title: "开票应收金额",
      dataIndex: "invoice_should_amount",
      editable: true,
    },
    {
      title: "开题应收金额",
      dataIndex: "invoice_should_amount",
      editable: true,
    },
    {
      title: "结题应收金额",
      dataIndex: "invoice_should_amount",
      editable: true,
    },
    {
      title: "预收款金额",
      dataIndex: "pre_receipt_amount",
      editable: true,
    },
    {
      title: "备注",
      dataIndex: "remark",
      editable: true,
    },
  ];

  const handleSave = (row: DataType) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.key === item.key);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row,
    });
    setDataSource(newData);
  };

  const columns = defaultColumns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record: DataType) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave,
      }),
    };
  });

  const tableSelect: TableRowSelection<DataType>["onChange"] = (
    newSelectedRowKeys,
    selectedRows
  ) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  useEffect(() => {
    for (let i = 0; i < 50; i++) {
      setDataSource((prev) => [
        ...prev,
        {
          key: i,
          contract_num: 100 + i,
          contract_date: i,
          contract_content: i,
          customer_unit: i,
          project_group: i,
          project_group_leader: i,
          customer_name: `name${i}`,
          customer_unit2: 21291 + i,
        },
      ]);
    }
  }, []);

  return (
    <div style={{ padding: "16px" }}>
      <BaseButton
        type="danger"
        style={{ marginBottom: "16px" }}
        onClick={handleDelete}
      >
        删除
      </BaseButton>
      <Table<DataType>
        components={{
          body: {
            row: EditableRow,
            cell: EditableCell,
          },
        }}
        rowClassName={() => "editable-row"}
        bordered
        dataSource={dataSource}
        scroll={{ x: 600 }}
        rowSelection={{
          selectedRowKeys: selectedRowKeys,
          onChange: tableSelect,
        }}
        columns={columns as ColumnTypes}
      />
    </div>
  );
};

export default Index;
