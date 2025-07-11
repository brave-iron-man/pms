import React, { useEffect, useState } from "react";
import { Popconfirm, Table, TableProps } from "antd";
import { BaseButton } from "@/uiComponents";
import { EditableRow, EditableCell } from "../editableModule";
import "../styles/edittable.scss";
import { TableRowSelection } from "antd/es/table/interface";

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
      width: 120,
    },
    {
      title: "合同生效日期",
      dataIndex: "effective_date",
    },
    {
      title: "合同服务内容",
      dataIndex: "service_content",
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
      title: "乙方单位名称",
      dataIndex: "part_b_company",
    },
    {
      title: "合同签约人",
      dataIndex: "sign_username",
    },
    {
      title: "乙方联系人",
      dataIndex: "sale_man",
    },
    {
      title: "所属大区",
      dataIndex: "belong_area",
    },
    {
      title: "所属区域",
      dataIndex: "belong_area",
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
      title: "增值总金额",
      dataIndex: "increment_amount",
    },
    {
      title: "已用增值金额",
      dataIndex: "incremented_amount",
    },
    {
      title: "可用增值金额",
      dataIndex: "open_increment_amount",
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
      title: "开票应收金额",
      dataIndex: "invoice_rec_amount",
    },
    {
      title: "开题应收金额",
      dataIndex: "proposal_rec_amount",
    },
    {
      title: "结题应收金额",
      dataIndex: "completed_rec_amount",
    },
    {
      title: "预收款金额",
      dataIndex: "pre_rec_amount",
    },
    {
      title: "备注",
      dataIndex: "crm_remark",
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
