import { Table, TableProps, Tooltip, Modal, Checkbox } from "antd";
import React, { useState, useEffect, useCallback } from "react";
import FilterTitle from "./filterTitle";
import { BaseIcon } from "@/uiComponents";
import Tags, { TagItem } from "./tags";
import style from "./index.module.scss";

interface BaseTableProps<T = any> extends TableProps<T> {
  columns: any[];
  paginationPosition?: "default" | "bottom";
  pageSize?: PageSizeType;
  listData?: TableListType;
  children?: React.ReactNode;
  onDownload?: () => void;
  onRefresh?: () => void;
  onParamsChange?: (params: any, pageObj?: PageSizeType) => void;
}

interface ColumnsConfigType {
  all: any[];
  visible: any[];
}
const Index: React.FC<BaseTableProps> = (props) => {
  const {
    columns = [],
    dataSource,
    onDownload,
    onRefresh,
    children,
    onChange,
    listData,
    pageSize,
    paginationPosition = "default",
    onParamsChange,
    ...rest
  } = props;

  const [tagsDataSource, setTagsDataSource] = useState<TagItem[]>([]);
  const [requestParam, setRequestParam] = useState<ObjType>({});
  const [columnModal, setColumnModal] = useState<boolean>(false);
  const [columnOption, setColumnOption] = useState<OptionsType[]>([]);
  const [columnValue, setColumnValue] = useState<string[]>([]);
  const [columnsConfig, setColumnsConfig] = useState<ColumnsConfigType>({
    all: [],
    visible: [],
  });

  const handleFilter = useCallback(
    (params: ObjType, currentData: TagItem) => {
      requestParam[currentData.tableName] = {
        ...requestParam[currentData.tableName],
        [currentData.fieldName]:
          params[currentData.tableName][currentData.fieldName],
      };
      setRequestParam({ ...requestParam });
      const idx = tagsDataSource.findIndex(
        (item: TagItem) => item.fieldName === currentData.fieldName
      );
      if (idx === -1) {
        tagsDataSource.push(currentData);
      } else {
        tagsDataSource[idx] = currentData;
      }
      setTagsDataSource([...tagsDataSource]);
      onParamsChange?.(requestParam);
    },
    [requestParam, tagsDataSource]
  );

  const deleteTag = useCallback(
    (tag: TagItem) => {
      const newData = tagsDataSource.filter(
        (item: TagItem) => item.fieldName !== tag.fieldName
      );
      requestParam[tag.tableName][tag.fieldName] = undefined;
      setRequestParam({ ...requestParam });
      onParamsChange?.(requestParam);
      setTagsDataSource([...newData]);
    },
    [requestParam, tagsDataSource, onParamsChange]
  );

  const tableChange: TableProps<any>["onChange"] = (
    pagination,
    filters,
    sorter: any
  ) => {
    const sortMap: ObjType = {
      ascend: {
        order_type: "ASC",
      },
      descend: {
        order_type: "DESC",
      },
    } as const;

    const tableName = sorter?.column?.title?.props?.tableName;
    let resultParams: ObjType = {};

    if (sorter?.field && sorter?.order && sortMap[sorter.order]) {
      requestParam[tableName] = requestParam[tableName]
        ? requestParam[tableName]
        : {
            [tableName]: {},
          };

      resultParams = {
        ...requestParam,
        [tableName]: {
          [sorter.field]: {
            ...requestParam[tableName][sorter.field],
            ...sortMap[sorter.order],
          },
        },
      };
      setRequestParam(resultParams);
    } else {
      for (const k in requestParam) {
        for (const j in requestParam[k]) {
          if (j === sorter.field) {
            delete requestParam[k][sorter.field].order_type;
          }
        }
      }
      resultParams = { ...requestParam };
      setRequestParam(resultParams);
    }
    onParamsChange?.(resultParams, {
      page: pagination.current,
      size: pagination.pageSize,
    });
  };

  const checkboxChange = useCallback((checkedValues: string[]) => {
    setColumnValue(checkedValues);
  }, []);

  const initColumns = useCallback(() => {
    const serialColumn = {
      title: "序号",
      fixed: "left",
      width: 50,
      render: (_: number, __: any, index: number) =>
        pageSize?.size! * (pageSize?.page! - 1) + index + 1,
    };

    const processedColumns = columns.map((item) => {
      if (!item.props) return { ...item, sorter: !!item.props };

      return {
        ...item,
        sorter: !!item.props,
        key: item.dataIndex,
        title: (
          <FilterTitle
            filterKey={item.dataIndex}
            filterValue={requestParam[item.props?.tableName]?.[item.dataIndex]}
            title={item.title}
            onFilter={handleFilter}
            {...item.props}
          />
        ),
      };
    });

    const allColumns = [serialColumn, ...processedColumns];
    setColumnsConfig({
      all: allColumns,
      visible: allColumns,
    });
  }, [columns, pageSize, requestParam]);

  useEffect(() => {
    initColumns();
  }, [columns, handleFilter, requestParam, pageSize]);

  const updateVisibleColumns = useCallback(() => {
    setColumnsConfig((prev) => ({
      ...prev,
      visible: prev.all.filter(
        (item) => columnValue.includes(item.dataIndex) || item.fixed
      ),
    }));
    setColumnModal(false);
  }, [columnValue]);

  useEffect(() => {
    if (columnModal) {
      setColumnValue(
        columnsConfig.visible.map((item) => item.dataIndex).filter(Boolean)
      );
      const options: OptionsType[] = columns.map((item) => ({
        value: item.dataIndex,
        label: item.title,
      }));
      setColumnOption(options);
    }
  }, [columnModal, columns]);

  return (
    <div className={style.baseTable}>
      <div className={style.header}>
        <div className={style.content}>{children}</div>
        <div className={style.iconGroups}>
          {onRefresh && (
            <Tooltip title="刷新">
              <span>
                <BaseIcon
                  type="symbol"
                  icon="icon-refresh"
                  iconClass={style.commonIcon}
                  onClick={onRefresh}
                />
              </span>
            </Tooltip>
          )}
          <Tooltip title="设置">
            <span>
              <BaseIcon
                type="symbol"
                icon="icon-set"
                iconClass={style.commonIcon}
                onClick={() => setColumnModal(true)}
              />
            </span>
          </Tooltip>
          {onDownload && (
            <Tooltip title="下载">
              <span>
                <BaseIcon
                  type="symbol"
                  icon="icon-download"
                  iconClass={style.commonIcon}
                  onClick={onDownload}
                />
              </span>
            </Tooltip>
          )}
        </div>
      </div>
      <Tags
        tagData={tagsDataSource}
        deleteTag={deleteTag}
      />
      <Table
        dataSource={dataSource}
        columns={columnsConfig.visible}
        onChange={tableChange}
        className={style.virtualTable}
        rowKey={rest.rowKey || "id"}
        pagination={{
          total: listData?.total_size,
          showTotal: (total) => `共 ${total} 条`,
          showQuickJumper: true,
          showSizeChanger: true,
          pageSizeOptions: ["100", "200", "500", "1000"],
          pageSize: pageSize?.size,
          current: pageSize?.page,
          style:
            paginationPosition === "bottom"
              ? {
                  position: "fixed",
                  right: "50px",
                  bottom: "0",
                }
              : {},
        }}
        {...rest}
      />
      <Modal
        title={"自定义显示列项"}
        open={columnModal}
        onOk={updateVisibleColumns}
        onCancel={() => setColumnModal(false)}
      >
        <div className={style.wraper}>
          <Checkbox.Group
            options={columnOption}
            value={columnValue}
            onChange={checkboxChange}
          />
        </div>
      </Modal>
    </div>
  );
};

export default Index;
