import React, { useEffect, useState } from "react";
import { Table, TableProps } from "antd";
import "../styles/edittable.scss";

interface ListDataType {
  projects: ObjType[];
  invoices: ObjType[];
  writeOffs: ObjType[];
  proposalTasks: ObjType[];
  transferOrders: ObjType[];
}
interface IProps {
  resultList: ListDataType;
  setResultList: (data: ListDataType) => void;
}

type ColumnTypes = Exclude<TableProps<ObjType>["columns"], undefined>;
const Index: React.FC<IProps> = props => {
  const { resultList, setResultList } = props;
  const [dataSource, setDataSource] = useState<ObjType[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10
  });

  const defaultColumns: (ColumnTypes[number] & {
    editable?: boolean;
    dataIndex?: string;
  })[] = [
    {
      title: "序号",
      width: 50,
      render: (_: number, record: any, index: number) =>
        pagesObj?.size! * (pagesObj?.page! - 1) + index + 1
    },
    {
      title: "发票号",
      dataIndex: "invoiceNumber",
      width: 140
    },
    {
      title: "申请日期",
      dataIndex: "applyDate",
      width: 160
    },
    {
      title: "发票申请人",
      dataIndex: "applicant",
      width: 160
    },
    {
      title: "发票所有人",
      dataIndex: "owner",
      width: 140
    },
    {
      title: "发票申请单号",
      dataIndex: "applyOrderNumber",
      width: 140
    },
    {
      title: "发票状态",
      dataIndex: "status",
      width: 160
    },
    {
      title: "发票账龄",
      dataIndex: "agingDays",
      width: 140
    },
    {
      title: "开票日期",
      dataIndex: "issueDate",
      width: 160
    },
    {
      title: "开票单位",
      dataIndex: "issuingCompany",
      width: 150
    },
    {
      title: "开票抬头",
      dataIndex: "invoiceTitle",
      width: 150
    },
    {
      title: "税率",
      dataIndex: "taxRate",
      width: 140
    },
    {
      title: "不含税金额",
      dataIndex: "amountExcludingTax",
      width: 140
    },
    {
      title: "税额",
      dataIndex: "taxAmount",
      width: 150
    },
    {
      title: "价税合计",
      dataIndex: "totalAmount",
      width: 150
    },
    {
      title: "已核销金额",
      dataIndex: "writtenOffAmount",
      width: 150
    },
    {
      title: "应收账龄",
      dataIndex: "receivableBalance",
      width: 140
    }
  ];

  const tableChange = (page: number, size: number) => {
    setPagesObj({ page, size });
  };

  useEffect(() => {
    setDataSource(resultList.invoices);
  }, [resultList]);

  return (
    <div style={{ padding: "16px" }}>
      <Table<ObjType>
        bordered
        dataSource={dataSource}
        scroll={{ x: 600 }}
        rowKey={"id"}
        columns={defaultColumns as ColumnTypes}
        pagination={{
          total: dataSource.length,
          showTotal: total => `共 ${total} 条`,
          showSizeChanger: true,
          showQuickJumper: true,
          pageSizeOptions: ["10", "20", "50", "100"],
          current: pagesObj.page,
          pageSize: pagesObj.size,
          onChange: tableChange
        }}
      />
    </div>
  );
};

export default Index;
