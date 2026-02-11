import React, { useState, useEffect } from "react";
import { TabsProps, Table, Tooltip } from "antd";
import { TabsLabel, BaseTabs } from "@/uiComponents";
import type { TableProps } from "antd/es/table";
import request, { apiMap } from "@/server";
import { columns } from "./data";
import { BaseIcon } from "@/uiComponents";
import CreateGroupTableButton from "./createGroupTableButton";
import style from "./index.module.scss";
import { nanoid } from "nanoid";
import BaseModalButton from "@/components/baseModalButton";
const Index: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string>("1");
  const [listData, setListData] = useState<ObjType>({
    total: 0,
    size: 100,
    records: [],
    pages: 1,
    current: 1,
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
  const [params, setParams] = useState<ObjType>({
    filterParams: { storage_code: "", proposal_code: "" },
    sortParams: [
      {
        column: "update_time",
        asc: false,
      },
    ],
  });

  const onChange: TableProps<any>["onChange"] = (
    pagination,
    filters,
    sorter: any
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

  const getTableList = async (params: ObjType) => {
    try {
      setLoading(true);
      const { data, status } = await request.post(apiMap.groupOrderPage, {
        page_param: {
          current: listData.current,
          size: listData.size,
        },
        sort_param: params.sortParams,
        check_status_list: activeKey === "1" ? [1, 3, 5] : [4],
        ...params.filterParams,
      });
      if (status.value === 200) {
        setListData({
          ...listData,
          records: data.records.map((item: ObjType) => ({
            ...item,
            key: nanoid(),
          })),
          total: data.total,
        });
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const downLoadList = async () => {
    try {
      const response = await request.post(
        apiMap.exportGroupOrderList,
        {
          page_param: {
            current: listData.current,
            size: listData.size,
          },
          sort_param: params.sortParams,
          check_status_list: activeKey === "1" ? [1, 3, 5] : [4],
        },
        { responseType: "blob" } // 将responseType放在正确的options位置
      );
      const statusText = activeKey === "1" ? "待处理" : "已处理";
      const randomNum = Date.now();
      const fileName = `分组表（${statusText}）${randomNum}.xlsx`;
      // 创建下载链接并触发下载
      const url = window.URL.createObjectURL(response);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();

      // 清理
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.log(error);
      // 可以添加错误提示
    }
  };

  const tabs: TabsProps["items"] = [
    {
      key: "1",
      label: (
        <TabsLabel
          labelText={"待处理"}
          labelValue={activeKey === "1" ? listData.total : 0}
        />
      ),
      children: (
        <div className={style.tableWrap}>
          <div className={style.header}>
            <div className={style.btns}>
              <CreateGroupTableButton
                refreshList={getTableList}
                params={params}
              />
              <BaseModalButton
                buttonIcon={"icon-delete"}
                modalTitle={"删除操作"}
                modalTitleIcon={"icon-delete"}
                buttonType={"danger"}
                buttonName={"删除"}
                modalText={"确认删除分组表吗？"}
                requestUrl={apiMap.removeGroupOrder}
                selectedKeys={selectedRows.map((item) => item.id)}
                refreshList={() => getTableList(params)}
                operateText={"删除"}
              />
            </div>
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
                    onClick={downLoadList}
                    iconClass={style.commonIcon}
                  />
                </span>
              </Tooltip>
            </div>
          </div>

          <Table
            columns={columns(1, listData, setParams, getTableList)}
            dataSource={listData.records}
            onChange={onChange}
            scroll={{ x: 1000, y: window.innerHeight - 350 }}
            rowSelection={{
              selectedRowKeys,
              onChange: (selectedRowKeys, selectedRows) => {
                setSelectedRowKeys(selectedRowKeys as string[]);
                setSelectedRows(selectedRows);
              },
            }}
            pagination={{
              pageSize: listData.size,
              total: listData.total,
              current: listData.current,
              showSizeChanger: true,
              showQuickJumper: true,
              pageSizeOptions: ["100", "200", "300", "500"],
              showTotal: (total) => `共 ${total} 条数据`,
              onChange: (page, pageSize) => {
                setListData({
                  ...listData,
                  current: page,
                  size: pageSize,
                });
              },
            }}
            loading={loading}
            rowKey={"key"}
          />
        </div>
      ),
    },
    {
      key: "2",
      label: <TabsLabel labelText={"已处理"} />,
      children: (
        <div className={style.tableWrap}>
          <div className={style.header}>
            <div className={style.btns}>
              <BaseModalButton
                buttonIcon={"icon-delete"}
                modalTitle={"删除操作"}
                modalTitleIcon={"icon-delete"}
                buttonType={"danger"}
                buttonName={"删除"}
                modalText={"确认删除分组表吗？"}
                requestUrl={apiMap.removeGroupOrder}
                selectedKeys={selectedRows.map((item) => item.id)}
                refreshList={() => getTableList(params)}
                operateText={"删除"}
              />
            </div>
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
                    onClick={downLoadList}
                    iconClass={style.commonIcon}
                  />
                </span>
              </Tooltip>
            </div>
          </div>
          <Table
            columns={columns(2, listData, setParams)}
            dataSource={listData.records}
            onChange={onChange}
            rowKey={"key"}
            rowSelection={{
              selectedRowKeys,
              onChange: (selectedRowKeys, selectedRows) => {
                setSelectedRowKeys(selectedRowKeys as string[]);
                setSelectedRows(selectedRows);
              },
            }}
            pagination={{
              pageSize: listData.size,
              total: listData.total,
              current: listData.current,
              showSizeChanger: true,
              showQuickJumper: true,
              pageSizeOptions: ["100", "200", "300", "500"],
              showTotal: (total) => `共 ${total} 条数据`,
              onChange: (page, pageSize) => {
                setListData({
                  ...listData,
                  current: page,
                  size: pageSize,
                });
              },
            }}
            scroll={{ x: 1000, y: window.innerHeight - 350 }}
          />
        </div>
      ),
    },
  ];

  const tabChange = (value: string) => {
    setActiveKey(value);
    setParams({
      filterParams: { storage_code: "", proposal_code: "" },
      sortParams: [
        {
          column: "insert_time",
          asc: false,
        },
      ],
    });
  };

  useEffect(() => {
    getTableList(params);
  }, [listData.current, listData.size, activeKey, params]);

  return (
    <div className="global-container">
      <BaseTabs
        className={style.tabs}
        activeKey={activeKey}
        onChange={tabChange}
        items={tabs}
      />
    </div>
  );
};

export default Index;
