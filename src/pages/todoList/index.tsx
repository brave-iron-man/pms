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
    filterParams: {},
    sortParams: [],
  });
  const [pagesObj, setPagesObj] = useState<PageSizeType>({
    page: 1,
    size: 10,
  });

  const getTableList = async () => {
    try {
      const { status, data } = await request.post(apiMap.proposaltodo, {
        page_param: {
          current: listData.current,
          size: listData.size,
        },
        sort_param: params.sortParams,
        ...params.filterParams,
      });
      if (status.value === 200) {
        // setListData({
        //   ...listData,
        //   records: data.records,
        //   total: data.total,
        // });
        setListData({
          total: 1,
          size: 100,
          records: [
            {
              id: 1,
              task_code: "SP12312dsd",
              flow_name: "流程名称",
              exception_type: "异常类型",
              proposal_status: 0,
              deal_opinion: "处理意见",
              insert_time: "2024-06-12 12:00:00",
              is_deal: 0,
            },
          ],
          pages: 1,
          current: 1,
        });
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

  const tabChange = useCallback((key: string) => {
    setActiveKey(key);
  }, []);

  const tabItems = [
    {
      key: "1",
      label: "待办列表",
      children: (
        <div className={style.tableWrap}>
          <div className={style.header}>
            <div className={style.iconGroups}>
              <Tooltip title="刷新">
                <span>
                  <BaseIcon
                    icon="icon-refresh"
                    onClick={getTableList}
                    iconClass={loading ? style.refreshIcon : style.commonIcon}
                  />
                </span>
              </Tooltip>
              <Tooltip title="下载">
                <span>
                  <BaseIcon
                    icon="icon-download"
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
            columns={columns}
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
    withLoading(getTableList());
  }, []);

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
