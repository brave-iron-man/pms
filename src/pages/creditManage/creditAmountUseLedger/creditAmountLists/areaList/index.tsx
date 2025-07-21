import { useCallback, useEffect, useState } from "react";
import { useLoading } from "@/hooks";
import { observer } from "mobx-react-lite";
import request from "@/server";
import Table from "@/components/table";

const Index = () => {
  const [loading, withLoading] = useLoading();
  const [dataSource, setDataSource] = useState<any>([]);
  const [listData, setListData] = useState<TableListType>();
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 100,
  });
  const [requestParams, setRequestParams] = useState<ObjType>({});

  const column: any = [
    {
      title: "所属区域",
      dataIndex: "primers_code",
      width: 140,
      props: {
        tableName: "b_bindex",
        singleSearch: true,
      },
    },
    {
      title: "总开题信用金额",
      dataIndex: "inventory_status",
      width: 120,
      props: {
        tableName: "b_bindex",
        singleSearch: true,
      },
    },
    {
      title: "使用中开题信用金额",
      dataIndex: "gene_name",
      props: {
        tableName: "b_bindex",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "未逾期开题信用金额",
      dataIndex: "primers_type",
      width: 120,
      render: (data: ObjType) => data?.label || "-",
    },
    {
      title: "已逾期开题信用金额",
      dataIndex: "primers_name",
      width: 120,
    },
    {
      title: "平均核销周期/天",
      dataIndex: "primers_sequence",
      width: 160,
    },
  ];

  const getPrimerList = useCallback(async () => {
    try {
      const res = await request.post(`/lib/primers/library/page`, {
        page: pagesObj.page,
        page_size: pagesObj.size,
        data_params: requestParams,
      });
      const { status, data } = res;
      if (status.value === 200) {
        setListData(data);
        const dataArr: ObjType[] = data.result.map((item: ObjType) => {
          return {
            ...item.b_bindex,
            id: item.b_bindex.id,
            storage_code: item.l_sampleorder.storage_code,
            customer_name: item.l_sampleorder.customer_name,
          };
        });
        setDataSource(dataArr);
      }
    } catch (err) {
      console.log(err);
    }
  }, [pagesObj, requestParams]);

  useEffect(() => {
    withLoading(getPrimerList());
  }, [pagesObj, requestParams]);

  return (
    <Table
      columns={column}
      loading={loading}
      listData={listData}
      pageSize={pagesObj}
      onRefresh={getPrimerList}
      requestParams={requestParams}
      setRequestParams={setRequestParams}
      paginationPosition={"default"}
      dataSource={dataSource}
      setPagesObj={setPagesObj}
      scroll={{ x: 1800 }}
    />
  );
};

export default observer(Index);
