import { useCallback, useEffect, useState } from "react";
import { useLoading } from "@/hooks";
import { observer } from "mobx-react-lite";
import request, { apiMap } from "@/server";
import { Table } from "antd";

interface IProps {
  creditType: 0 | 1 | 2;
  deptLevel: 0 | 1 | 2 | 3;
}

const COLUMN_MAP = {
  0: {
    name: "所属部门",
    field: "deptName",
  },
  1: {
    name: "所属大区",
    field: "regionName",
  },
  2: {
    name: "所属区域",
    field: "areaName",
  },
  3: {
    name: "所属销售",
    field: "salesName",
  },
};

const Index: React.FC<IProps> = (props) => {
  const { creditType, deptLevel } = props;
  const [loading, withLoading] = useLoading();
  const [dataSource, setDataSource] = useState<any>([]);
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 100,
  });

  const column: any = [
    {
      title: COLUMN_MAP[deptLevel].name,
      dataIndex: COLUMN_MAP[deptLevel].field,
      width: 120,
    },
    {
      title: "总开题信用金额",
      dataIndex: "total_credit_quota",
      width: 170,
    },
    {
      title: "使用中开题信用金额",
      dataIndex: "exec_credit_quota",
      width: 170,
    },
    {
      title: "未逾期开题信用金额",
      dataIndex: "current_credit_quota",
      width: 170,
    },
    {
      title: "已逾期开题信用金额",
      dataIndex: "delinquent_credit_quota",
      width: 160,
    },
    {
      title: "平均核销周期/天",
      width: 150,
    },
  ];

  const getDepartmentList = useCallback(async () => {
    try {
      const res = await request.post(apiMap.getCreditLedger, {
        page: pagesObj.page,
        page_size: pagesObj.size,
        data_params: {
          credit_type: creditType,
          dept_level: deptLevel,
          apply_user_id: "",
        },
      });
      const { status, data } = res;
      if (status.value === 200) {
        const dataArr: ObjType[] = data.creditLedger.map((item: ObjType) => {
          return {
            ...item,
            id: item.depart_id,
          };
        });
        setDataSource(dataArr);
      }
    } catch (err) {
      console.log(err);
    }
  }, [pagesObj, creditType, deptLevel]);

  useEffect(() => {
    withLoading(getDepartmentList());
  }, [pagesObj, creditType, deptLevel]);

  return (
    <Table
      columns={column}
      loading={loading}
      dataSource={dataSource}
      style={{ marginTop: "20px" }}
      scroll={{ x: 1000 }}
      rowKey={"id"}
      pagination={{
        total: dataSource.length,
        showTotal: (total) => `共 ${total} 条`,
        current: pagesObj.page,
        pageSize: pagesObj.size,
        onChange: (page, pageSize) => {
          setPagesObj({
            page: page,
            size: pageSize,
          });
        },
      }}
    />
  );
};

export default observer(Index);
