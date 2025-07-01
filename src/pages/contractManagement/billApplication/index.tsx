import React, { useCallback, useEffect, useMemo, useState } from "react";
import { BaseButton, BaseTabs } from "@/uiComponents";
import request, { apiMap } from "@/server";
import Table from "@/components/table";
import { useLoading } from "@/hooks";
import { tabsStore } from "@/stores";
import SubmitModalButton from "./submitModalButton";

const column: any = [
  {
    title: "合同编号",
    dataIndex: "primers_code",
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
            // addTabKeys("billApplicationDetail");
          }}
        >
          {text}
        </a>
      );
    },
  },
  {
    title: "合同生效日期",
    dataIndex: "inventory_status",
    width: 150,
    props: {
      tableName: "b_bindex",
      singleSearch: true,
    },
    render: (data: ObjType) => data?.label || "-",
  },
  {
    title: "合同服务内容",
    dataIndex: "gene_name",
    props: {
      tableName: "b_bindex",
      singleSearch: true,
    },
    width: 150,
  },
  {
    title: "客户单位",
    dataIndex: "primers_type",
    width: 120,
    render: (data: ObjType) => data?.label || "-",
  },
  {
    title: "课题组",
    dataIndex: "primers_name",
    width: 120,
  },
  {
    title: "课题组负责人",
    dataIndex: "primers_sequence",
    width: 150,
  },
  {
    title: "客户姓名",
    dataIndex: "fragment_length",
    width: 120,
  },
  {
    title: "乙方单位名称",
    dataIndex: "storage_code",
    width: 150,
    props: {
      tableName: "l_sampleorder",
      singleSearch: true,
    },
  },
  {
    title: "合同签约人",
    dataIndex: "customer_name",
    width: 120,
  },
  {
    title: "乙方联系人",
    dataIndex: "base_num",
    width: 120,
  },
  {
    title: "所属大区",
    dataIndex: "purification_method",
    width: 120,
  },
  {
    title: "所属区域",
    dataIndex: "od_tube",
    width: 120,
  },
  {
    title: "合同金额",
    dataIndex: "split_tube_num",
    width: 120,
  },
  {
    title: "已开票金额",
    dataIndex: "embellish_5",
    width: 140,
  },
  {
    title: "已收款金额",
    dataIndex: "embellish_3",
    width: 140,
  },
  {
    title: "转出金额",
    dataIndex: "embellish_mid",
    width: 120,
  },
  {
    title: "转入金额",
    dataIndex: "embellish_mid",
    width: 120,
  },
  {
    title: "总收款金额",
    dataIndex: "embellish_mid",
    width: 140,
  },
  {
    title: "增值总金额",
    dataIndex: "embellish_mid",
    width: 140,
  },
  {
    title: "已用增值金额",
    dataIndex: "embellish_mid",
    width: 140,
  },
  {
    title: "可用增值金额",
    dataIndex: "embellish_mid",
    width: 140,
  },
  {
    title: "已开题金额",
    dataIndex: "embellish_mid",
    width: 140,
  },
  {
    title: "已结题金额",
    dataIndex: "embellish_mid",
    width: 140,
  },
  {
    title: "开票应收金额",
    dataIndex: "embellish_mid",
    width: 140,
  },
  {
    title: "开题应收金额",
    dataIndex: "embellish_mid",
    width: 140,
  },
  {
    title: "结题应收金额",
    dataIndex: "embellish_mid",
    width: 140,
  },
  {
    title: "预收款金额",
    dataIndex: "embellish_mid",
    width: 140,
  },
  {
    title: "备注",
    dataIndex: "remark",
    width: 120,
  },
];

const Index = () => {
  const { addTabKeys } = tabsStore;
  const [activeKey, setActiveKey] = useState<string>("1");
  const [loading, withLoading] = useLoading();
  const [dataSource, setDataSource] = useState<any>([]);
  const [listData, setListData] = useState<TableListType>();
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [pagesObj, setPagesObj] = useState<any>({
    page: 1,
    size: 100,
  });
  const [requestParams, setRequestParams] = useState<ObjType>({});

  const tableChange = useCallback((params: any, pagesObj?: PageSizeType) => {
    if (pagesObj) {
      setPagesObj(pagesObj);
    }
    setRequestParams(params);
  }, []);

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

  const tabChange = useCallback((key: string) => {
    setActiveKey(key);
    setRequestParams({});
    setSelectedRowKeys([]);
  }, []);

  const onSelectChange = useCallback((selectedRowKeys: any) => {
    setSelectedRowKeys(selectedRowKeys);
  }, []);

  const tabItems = useMemo(() => {
    return [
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
            rowSelection={{
              selectedRowKeys: selectedRowKeys,
              onChange: onSelectChange,
            }}
            onParamsChange={tableChange}
            scroll={{ x: 1800 }}
          >
            <BaseButton
              type="cancel"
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
            rowSelection={{
              selectedRowKeys: selectedRowKeys,
              onChange: onSelectChange,
            }}
            onParamsChange={tableChange}
            scroll={{ x: 1800 }}
          >
            <SubmitModalButton selectedKeys={["primer"]} />
            <BaseButton
              type="cancel"
              icon="icon-primer"
            >
              删除
            </BaseButton>
          </Table>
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
          >
            <BaseButton
              type="cancel"
              icon="icon-primer"
              style={{ marginRight: "10px" }}
            >
              撤回
            </BaseButton>
            <BaseButton
              type="cancel"
              icon="icon-primer"
              style={{ marginRight: "10px" }}
            >
              发送对账单
            </BaseButton>
            <BaseButton
              type="cancel"
              icon="icon-primer"
              style={{ marginRight: "10px" }}
            >
              预览对账单
            </BaseButton>
            <BaseButton
              type="cancel"
              icon="icon-primer"
            >
              导出对账单
            </BaseButton>
          </Table>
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
          >
            <BaseButton
              type="cancel"
              icon="icon-primer"
            >
              导出对账单
            </BaseButton>
          </Table>
        ),
      },
    ];
  }, [
    dataSource,
    column,
    loading,
    tableChange,
    getPrimerList,
    selectedRowKeys,
    pagesObj,
    listData,
  ]);

  useEffect(() => {
    withLoading(getPrimerList());
  }, [pagesObj, requestParams]);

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
