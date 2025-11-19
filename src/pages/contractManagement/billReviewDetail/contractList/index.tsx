import React, { useEffect, useState } from "react";
import { Table, TableProps } from "antd";
import "../styles/edittable.scss";

interface ListDataType {
  invoiceInfo: ObjType[];
  contractInfo: ObjType[];
  proposalTaskInfo: ObjType[];
}
interface IProps {
  listData: ListDataType;
  setResultList: (data: ListDataType) => void;
}

type ColumnTypes = Exclude<TableProps<ObjType>["columns"], undefined>;
const Index: React.FC<IProps> = (props) => {
  const { listData, setResultList } = props;
  const [dataSource, setDataSource] = useState<ObjType[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10,
  });

  const defaultColumns: (ColumnTypes[number] & {
    editable?: boolean;
    dataIndex?: string;
  })[] = [
    {
      title: "序号",
      width: 50,
      render: (_: number, record: any, index: number) =>
        pagesObj?.size! * (pagesObj?.page! - 1) + index + 1,
    },
    {
      title: "合同编号",
      dataIndex: "contract_code",
      width: 140,
    },
    {
      title: "合同生效日期",
      dataIndex: "effective_date",
      width: 160,
    },
    {
      title: "合同服务内容",
      dataIndex: "service_content",
      width: 160,
    },
    {
      title: "客户单位",
      dataIndex: "part_a_company",
      width: 140,
    },
    {
      title: "课题组",
      dataIndex: "group_name",
      width: 140,
    },
    {
      title: "课题组负责人",
      dataIndex: "group_leader",
      width: 160,
    },
    {
      title: "客户姓名",
      dataIndex: "contact_name",
      width: 140,
    },
    {
      title: "乙方单位名称",
      dataIndex: "part_b_company",
      width: 160,
    },
    {
      title: "合同签约人",
      dataIndex: "sign_username",
      width: 150,
    },
    {
      title: "乙方联系人",
      dataIndex: "sale_man",
      width: 150,
    },
    {
      title: "所属大区",
      dataIndex: "belong_area",
      width: 140,
    },
    {
      title: "所属区域",
      dataIndex: "belong_area",
      width: 140,
    },
    {
      title: "合同金额",
      dataIndex: "total_amount",
      width: 140,
    },
    {
      title: "已开票金额",
      dataIndex: "invoiced_amount",
      width: 150,
    },
    {
      title: "已收款金额",
      dataIndex: "collected_amount",
      width: 150,
    },
    {
      title: "转出金额",
      dataIndex: "transfer_out_amount",
      width: 140,
    },
    {
      title: "转入金额",
      dataIndex: "transfer_in_amount",
      width: 140,
    },
    {
      title: "总收款金额",
      dataIndex: "total_collected_amount",
      width: 150,
    },
    {
      title: "增值总金额",
      dataIndex: "increment_amount",
      width: 150,
    },
    {
      title: "已用增值金额",
      dataIndex: "incremented_amount",
      width: 160,
    },
    {
      title: "可用增值金额",
      dataIndex: "open_increment_amount",
      width: 160,
    },
    {
      title: "已开题金额",
      dataIndex: "proposed_amount",
      width: 150,
    },
    {
      title: "已结题金额",
      dataIndex: "completed_amount",
      width: 150,
    },
    {
      title: "开票应收金额",
      dataIndex: "invoice_rec_amount",
      width: 160,
    },
    {
      title: "开题应收金额",
      dataIndex: "proposal_rec_amount",
      width: 160,
    },
    {
      title: "结题应收金额",
      dataIndex: "completed_rec_amount",
      width: 160,
    },
    {
      title: "预收款金额",
      dataIndex: "pre_rec_amount",
      width: 150,
    },
    {
      title: "备注",
      dataIndex: "crm_remark",
      width: 140,
    },
  ];

  const tableChange = (page: number, size: number) => {
    setPagesObj({ page, size });
  };
  const handleSave = (row: ObjType) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.id === item.id);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row,
    });
    setResultList({
      ...listData,
      contractInfo: newData,
    });
    setDataSource(newData);
  };

  const columns = defaultColumns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record: ObjType) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave,
      }),
    };
  });

  useEffect(() => {
    setDataSource(listData.contractInfo);
  }, [listData]);

  return (
    <div style={{ padding: "16px" }}>
      <Table<ObjType>
        bordered
        dataSource={dataSource}
        scroll={{ x: 600 }}
        rowKey={"id"}
        columns={columns as ColumnTypes}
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
