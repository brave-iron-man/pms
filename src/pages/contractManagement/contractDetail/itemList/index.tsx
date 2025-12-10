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
  const { resultList } = props;
  const [dataSource, setDataSource] = useState<ObjType[]>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10
  });

  const defaultColumns: ObjType[] = [
    {
      title: "子项目编号",
      dataIndex: "projectCode",
      width: 160
    },

    {
      title: "创建日期",
      dataIndex: "createDate",
      width: 150
    },
    {
      title: "产品名称",
      dataIndex: "productName",
      width: 160
    },
    {
      title: "产品类型",
      dataIndex: "productType",
      width: 140
    },
    {
      title: "产品线名称",
      dataIndex: "productLineName",
      width: 140
    },
    {
      title: "价格区间",
      dataIndex: "priceSection",
      width: 140
    },
    {
      title: "提成系数",
      dataIndex: "commissionRate",
      width: 140
    },
    {
      title: "样本单价",
      dataIndex: "samplePrice",
      width: 140
    },
    {
      title: "样本个数",
      dataIndex: "sampleCount",
      width: 140
    },
    {
      title: "子项目金额",
      dataIndex: "subProjectAmount",
      width: 140
    },
    {
      title: "合同编号",
      dataIndex: "contractCode",
      width: 160
    },
    {
      title: "合同生效日期",
      dataIndex: "contractEffectiveDate",
      width: 140
    },
    {
      title: "合同类型",
      dataIndex: "contractType",
      width: 160
    },
    {
      title: "客户单位",
      dataIndex: "customerCompany",
      width: 160
    },
    {
      title: "客户单位类型",
      dataIndex: "customerCompanyType",
      width: 160
    },
    {
      title: "课题组负责人",
      dataIndex: "researchGroupLeader",
      width: 140
    },
    {
      title: "客户姓名",
      dataIndex: "customerName"
    },
    {
      title: "客户电话",
      dataIndex: "customerPhone"
    },
    {
      title: "客户邮箱",
      dataIndex: "customerEmail"
    },
    {
      title: "乙方单位",
      dataIndex: "partyBCompany"
    },
    {
      title: "销售姓名",
      dataIndex: "salesName"
    },
    {
      title: "销售部门",
      dataIndex: "salesDepartment"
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
    setDataSource(resultList.projects);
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
