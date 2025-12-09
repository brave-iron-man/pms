import React, { useEffect, useMemo, useState } from "react";
import { Table } from "antd";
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

const Index: React.FC<IProps> = props => {
  const { resultList, setResultList } = props;
  const [dataSource, setDataSource] = useState<ObjType[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10
  });

  const defaultColumns: ObjType[] = [
    {
      title: "单价流水号",
      dataIndex: "",
      width: 120
    },
    {
      title: "合同编号",
      dataIndex: "contractCode"
    },
    {
      title: "合同状态",
      dataIndex: "contractStatus"
    },
    {
      title: "合同类型",
      dataIndex: "contractType"
    },
    {
      title: "客户单位名称",
      dataIndex: "customerName"
    },
    {
      title: "客户单位类型",
      dataIndex: "customerType"
    },
    {
      title: "课题组负责人",
      dataIndex: "groupDirector"
    },
    {
      title: "客户姓名",
      dataIndex: "contactName"
    },
    {
      title: "客户电话",
      dataIndex: "contactPhone"
    },
    {
      title: "客户邮箱",
      dataIndex: "contactEmail"
    },
    {
      title: "销售部门",
      dataIndex: "salesDepartment"
    },
    {
      title: "合同生效日期",
      dataIndex: "effectiveDate"
    },
    {
      title: "发票所有人",
      dataIndex: "invoiceOwner"
    },
    {
      title: "发票号",
      dataIndex: "invoiceNumber"
    },
    {
      title: "开票日期",
      dataIndex: "invoiceDate"
    },
    {
      title: "开票抬头",
      dataIndex: "invoiceTitle"
    },
    {
      title: "核销所有人",
      dataIndex: "writeOffOwner"
    },
    {
      title: "核销日期",
      dataIndex: "writeOffDate"
    },
    {
      title: "发票金额",
      dataIndex: "invoiceAmount"
    },
    {
      title: "当期核销金额",
      dataIndex: "writeOffAmount"
    }
  ];

  const columns: any = useMemo(() => {
    defaultColumns.unshift({
      title: "序号",
      width: 50,
      render: (_: number, record: any, index: number) =>
        pagesObj?.size! * (pagesObj?.page! - 1) + index + 1
    });
    return defaultColumns;
  }, [pagesObj, defaultColumns]);

  const tableChange = (page: number, size: number) => {
    setPagesObj({ page, size });
  };

  useEffect(() => {
    setDataSource(resultList.writeOffs);
  }, [resultList]);

  return (
    <div style={{ padding: "16px" }}>
      <Table<ObjType>
        bordered
        dataSource={dataSource}
        scroll={{ x: 600 }}
        rowKey={"id"}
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
        columns={columns}
      />
    </div>
  );
};

export default Index;
