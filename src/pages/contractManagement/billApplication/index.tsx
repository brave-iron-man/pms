import React, { useCallback, useEffect, useState } from "react";
import { BaseButton, BaseTabs } from "@/uiComponents";
import request, { apiMap } from "@/server";
import Table from "@/components/table";
import { useLoading } from "@/hooks";
import { tabsStore } from "@/stores";

const Index = () => {
  const { addTabKeys } = tabsStore;
  const [activeKey, setActiveKey] = useState<string>("1");
  const [loading, withLoading] = useLoading();
  const [dataSource, setDataSource] = useState<any>([]);
  const [listData, setListData] = useState<TableListType>();
  const [pagesObj, setPagesObj] = useState<any>({
    page: 1,
    size: 100,
  });
  const [requestParams, setRequestParams] = useState<ObjType>({});

  const column: any = [
    {
      title: "序号",
      fixed: "left",
      width: 50,
      render: (_: number, record: any, index: number) =>
        pagesObj.size! * (pagesObj.page! - 1) + index + 1,
    },
    {
      title: "引物编号",
      dataIndex: "primers_code",
      sorter: true,
      width: 120,
      props: {
        tableName: "b_bindex",
        singleSearch: true,
      },
      render: (text: string) => {
        return (
          <a
            onClick={(e) => {
              e.preventDefault();
              addTabKeys("billApplicationDetail");
            }}
          >
            {text}
          </a>
        );
      },
    },
    {
      title: "库存状态",
      dataIndex: "inventory_status",
      sorter: true,
      width: 120,
      props: {
        tableName: "b_bindex",
        singleSearch: true,
      },
      render: (data: ObjType) => data?.label || "-",
    },
    {
      title: "基因名称",
      dataIndex: "gene_name",
      sorter: true,
      props: {
        tableName: "l_genetask",
        singleSearch: true,
      },
      width: 120,
    },
    {
      title: "前/后/其他",
      dataIndex: "primers_type",
      sorter: true,
      width: 120,
      render: (data: ObjType) => data?.label || "-",
    },
    {
      title: "引物名称",
      dataIndex: "primers_name",
      sorter: true,
      width: 120,
    },
    {
      title: "引物序列",
      dataIndex: "primers_sequence",
      sorter: true,
      width: 160,
    },
    {
      title: "片段长度",
      dataIndex: "fragment_length",
      sorter: true,
      width: 160,
    },
    {
      title: "入库单号",
      dataIndex: "storage_code",
      sorter: true,
      width: 120,
      props: {
        tableName: "l_sampleorder",
        singleSearch: true,
      },
    },
    {
      title: "客户名称",
      dataIndex: "customer_name",
      sorter: true,
      width: 120,
    },
    {
      title: "碱基数",
      dataIndex: "base_num",
      sorter: true,
      width: 120,
    },
    {
      title: "纯化方法",
      dataIndex: "purification_method",
      sorter: true,
      width: 120,
    },
    {
      title: "OD/管",
      dataIndex: "od_tube",
      sorter: true,
      width: 120,
    },
    {
      title: "分装管数",
      dataIndex: "split_tube_num",
      sorter: true,
      width: 120,
    },
    {
      title: "5'修饰",
      dataIndex: "embellish_5",
      sorter: true,
      width: 120,
    },
    {
      title: "3'修饰",
      dataIndex: "embellish_3",
      sorter: true,
      width: 120,
    },
    {
      title: "中间修饰",
      dataIndex: "embellish_mid",
      sorter: true,
      width: 120,
    },
    {
      title: "备注",
      dataIndex: "remark",
      sorter: true,
      width: 120,
    },
  ];

  const tableChange = (params: any, pagesObj?: PageSizeType) => {
    if (pagesObj) {
      setPagesObj(pagesObj);
    }
    setRequestParams(params);
  };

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

  const tabChange = (key: string) => {
    setActiveKey(key);
  };

  const tabItems = [
    {
      key: "1",
      label: "待申请",
      children: (
        <Table
          style={{ marginTop: "20px" }}
          columns={column}
          loading={loading}
          listData={listData}
          pageSize={pagesObj}
          onRefresh={getPrimerList}
          paginationPosition={"bottom"}
          dataSource={dataSource}
          onParamsChange={tableChange}
          scroll={{ x: 1800 }}
        >
          <BaseButton
            type="cancel"
            iconType="symbol"
            icon="icon-primer"
          >
            生成对账单
          </BaseButton>
        </Table>
      ),
    },
    {
      key: "2",
      label: "待提交",
      children: (
        <Table
          style={{ marginTop: "20px" }}
          columns={column}
          loading={loading}
          listData={listData}
          pageSize={pagesObj}
          onRefresh={getPrimerList}
          paginationPosition={"bottom"}
          dataSource={dataSource}
          onParamsChange={tableChange}
          scroll={{ x: 1800 }}
        />
      ),
    },
    {
      key: "3",
      label: "已提交",
      children: (
        <Table
          style={{ marginTop: "20px" }}
          columns={column}
          loading={loading}
          listData={listData}
          pageSize={pagesObj}
          onRefresh={getPrimerList}
          paginationPosition={"bottom"}
          dataSource={dataSource}
          onParamsChange={tableChange}
          scroll={{ x: 1800 }}
        />
      ),
    },
    {
      key: "4",
      label: "已发送",
      children: (
        <Table
          style={{ marginTop: "20px" }}
          columns={column}
          loading={loading}
          listData={listData}
          pageSize={pagesObj}
          onRefresh={getPrimerList}
          paginationPosition={"bottom"}
          dataSource={dataSource}
          onParamsChange={tableChange}
          scroll={{ x: 1800 }}
        />
      ),
    },
  ];

  return (
    <div className="global-container">
      <BaseTabs
        activeKey={activeKey}
        onChange={tabChange}
        items={tabItems}
      />
    </div>
  );
};

export default Index;
