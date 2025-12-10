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
      title: "开题单号",
      dataIndex: "proposalOrderNumber",
      width: 140
    },
    {
      title: "项目状态",
      dataIndex: "projectStatus",
      width: 160
    },
    {
      title: "子项目编号",
      dataIndex: "subProjectCode",
      width: 160
    },
    {
      title: "任务单类型",
      dataIndex: "taskType",
      width: 140
    },
    {
      title: "开题样本数量",
      dataIndex: "proposalSampleCount",
      width: 140
    },
    {
      title: "入库单号",
      dataIndex: "storageOrderNumber",
      width: 160
    },
    {
      title: "收样日期",
      dataIndex: "sampleReceiveDate",
      width: 140
    },
    {
      title: "开题日期",
      dataIndex: "proposalDate",
      width: 160
    },
    {
      title: "结题日期",
      dataIndex: "completionDate",
      width: 150
    },
    {
      title: "开题金额",
      dataIndex: "proposalAmount",
      width: 150
    },
    {
      title: "结题金额",
      dataIndex: "completionAmount",
      width: 140
    },
    {
      title: "结题核销金额",
      dataIndex: "writtenOffAmount",
      width: 140
    },
    {
      title: "开题应收金额",
      dataIndex: "receivableOnProposal",
      width: 150
    },
    {
      title: "结题应收金额",
      dataIndex: "receivableOnCompletion",
      width: 150
    },
    {
      title: "应收账龄",
      dataIndex: "receivableAgingDays",
      width: 140
    }
  ];

  const tableChange = (page: number, size: number) => {
    setPagesObj({ page, size });
  };

  useEffect(() => {
    setDataSource(resultList.proposalTasks);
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
