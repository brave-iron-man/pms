import React, { useCallback, useEffect, useState } from "react";
import { BaseIcon, BaseTabs } from "@/uiComponents";
import request, { apiMap } from "@/server";
import { Table, TableProps, Tooltip } from "antd";
import { useLoading } from "@/hooks";
import { columns } from "./data";
import { getPermission } from "@/utils/tools";
import style from "./index.module.scss";

const Index = () => {
  const [activeKey, setActiveKey] = useState<string>("1");
  const [loading, withLoading] = useLoading();
  const [listData, setListData] = useState<ObjType>({
    total: 0,
    size: 100,
    records: [],
    pages: 1,
    current: 1,
  });
  const [params, setParams] = useState<ObjType>({
    filterParams: {
      is_deal: 0,
    },
    sortParams: [],
  });
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10,
  });

  const getTableList = async (params: ObjType) => {
    try {
      const { status, data } = await request.post(apiMap.proposaltodo, {
        page_param: {
          current: listData.current,
          size: listData.size,
        },
        orders: params.sortParams,
        ...params.filterParams,
        is_deal: activeKey === "1" ? 0 : 1,
      });
      if (status.value === 200) {
        setListData({
          ...listData,
          records: data.records,
          total: data.total,
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  const downloadList = async () => {
    try {
      const data = await request.post(
        apiMap.proposaltodoExport,
        {
          page_param: {
            current: listData.current,
            size: listData.size,
          },
          orders: params.sortParams,
          ...params.filterParams,
          is_deal: activeKey === "1" ? 0 : 1,
        },
        {
          responseType: "blob",
        },
      );
      if (data) {
        const downloadUrl = window.URL.createObjectURL(data);
        const a = document.createElement("a");
        a.href = downloadUrl;
        a.download = `${activeKey === "1" ? "待处理" : "已处理"}列表.xlsx`; // 设置下载文件名
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(downloadUrl);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const onChange: TableProps<any>["onChange"] = (
    pagination,
    filters,
    sorter: any,
  ) => {
    if (sorter) {
      setParams({
        ...params,
        sortParams: [
          {
            column: sorter.field,
            asc: sorter.order === "ascend",
          },
        ],
      });
    }
    if (filters) {
      setParams({
        ...params,
        filterParams: filters,
      });
    }
  };

  const tableChange = (page: number, size: number) => {
    setPagesObj({ page, size });
  };

  const tabChange = (key: string) => {
    setActiveKey(key);
    setPagesObj({ page: 1, size: 10 });
    setListData({
      total: 0,
      size: 100,
      records: [],
      pages: 1,
      current: 1,
    });
  };

  const tabItems = [
    {
      key: "1",
      label: "待处理",
      children: (
        <div className={style.tableWrap}>
          <div className={style.header}>
            <div className={style.iconGroups}>
              <Tooltip title="刷新">
                <span>
                  <BaseIcon
                    icon="icon-refresh"
                    onClick={() => getTableList(params)}
                    iconClass={loading ? style.refreshIcon : style.commonIcon}
                  />
                </span>
              </Tooltip>
              <Tooltip title="下载">
                <span>
                  <BaseIcon
                    icon="icon-download"
                    onClick={downloadList}
                    iconClass={style.commonIcon}
                  />
                </span>
              </Tooltip>
            </div>
          </div>
          <Table
            bordered
            dataSource={listData.records}
            scroll={{ x: 600 }}
            rowKey={"id"}
            loading={loading}
            columns={columns(params, getTableList)}
            onChange={onChange}
            pagination={{
              total: listData.total,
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
      ),
    },
    {
      key: "2",
      label: "已处理",
      children: (
        <div className={style.tableWrap}>
          <div className={style.header}>
            <div className={style.iconGroups}>
              <Tooltip title="刷新">
                <span>
                  <BaseIcon
                    icon="icon-refresh"
                    onClick={() => getTableList(params)}
                    iconClass={loading ? style.refreshIcon : style.commonIcon}
                  />
                </span>
              </Tooltip>
              <Tooltip title="下载">
                <span>
                  <BaseIcon
                    icon="icon-download"
                    onClick={downloadList}
                    iconClass={style.commonIcon}
                  />
                </span>
              </Tooltip>
            </div>
          </div>
          <Table
            bordered
            dataSource={listData.records}
            scroll={{ x: 600 }}
            rowKey={"id"}
            loading={loading}
            columns={columns(params, getTableList)}
            onChange={onChange}
            pagination={{
              total: listData.total,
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
      ),
    },
  ];

  useEffect(() => {
    withLoading(getTableList(params));
  }, [pagesObj, params, activeKey]);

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
