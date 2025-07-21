import React, { useEffect, useState } from "react";
import { Popconfirm, Table, TableProps } from "antd";
import { BaseButton } from "@/uiComponents";
import { TableRowSelection } from "antd/es/table/interface";

const Index: React.FC = () => {
  const [dataSource, setDataSource] = useState<ObjType[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10,
  });
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const columns = [
    {
      title: "序号",
      width: 50,
      render: (_: number, record: any, index: number) =>
        pagesObj?.size! * (pagesObj?.page! - 1) + index + 1,
    },
    {
      title: "合同编号",
      dataIndex: "contract_code",
      width: 120,
    },
    {
      title: "合同生效日期",
      dataIndex: "effective_date",
    },
    {
      title: "客户单位",
      dataIndex: "name_cn",
    },
    {
      title: "课题组",
      dataIndex: "group_name",
    },
    {
      title: "课题组负责人",
      dataIndex: "group_leader",
    },
    {
      title: "客户姓名",
      dataIndex: "contact_name",
    },
    {
      title: "合同返还日期",
      dataIndex: "part_b_company",
    },
    {
      title: "合同金额",
      dataIndex: "total_amount",
    },
    {
      title: "已开票金额",
      dataIndex: "invoiced_amount",
    },
    {
      title: "已收款金额",
      dataIndex: "collected_amount",
    },
    {
      title: "转出金额",
      dataIndex: "transfer_out_amount",
    },
    {
      title: "转入金额",
      dataIndex: "transfer_in_amount",
    },
    {
      title: "总收款金额",
      dataIndex: "total_collected_amount",
    },
    {
      title: "已开题金额",
      dataIndex: "proposed_amount",
    },
    {
      title: "已结题金额",
      dataIndex: "completed_amount",
    },
    {
      title: "使用中开题信用金额",
      dataIndex: "completed_amount",
    },
    {
      title: "增值总金额",
      dataIndex: "increment_amount",
    },
    {
      title: "已用增值金额",
      dataIndex: "incremented_amount",
    },
    {
      title: "垫款金额",
      dataIndex: "open_increment_amount",
    },
  ];

  const tableChange = (page: number, size: number) => {
    setPagesObj({ page, size });
  };

  const tableSelect: TableRowSelection<ObjType>["onChange"] = (
    newSelectedRowKeys
  ) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  return (
    <div style={{ padding: "16px" }}>
      <Table
        bordered
        dataSource={dataSource}
        scroll={{ x: 600 }}
        rowKey={"id"}
        rowSelection={{
          selectedRowKeys: selectedRowKeys,
          onChange: tableSelect,
        }}
        columns={columns}
        pagination={{
          total: dataSource.length,
          showTotal: (total) => `共 ${total} 条`,
          showSizeChanger: true,
          showQuickJumper: true,
          pageSizeOptions: ["10", "20", "50", "100"],
          current: pagesObj.page,
          pageSize: pagesObj.size,
          onChange: tableChange,
        }}
      />
    </div>
  );
};

export default Index;
