import { Table, TableProps, Tooltip, Modal, Checkbox, Popover } from 'antd';
import React, { useState, useEffect, useCallback } from 'react';
import FilterTitle from './filterTitle';
import { BaseIcon } from '@/uiComponents';
import Tags, { TagItem } from './tags';
import style from './index.module.scss';

interface BaseTableProps<T = any> extends TableProps<T> {
    columns: any[];
    paginationPosition?: 'default' | 'bottom';
    pageSize?: PageSizeType;
    listData?: TableListType;
    children?: React.ReactNode;
    showSetColumn?: boolean;
    mouseEnterDelay?: number;
    onDownload?: () => void;
    onRefresh?: () => void;
    requestParams: ObjType;
    setRequestParams: (data: ObjType) => void;
    setPagesObj?: (pageObj: PageSizeType) => void;
}

interface ColumnsConfigType {
    all: any[];
    visible: any[];
}
const Index: React.FC<BaseTableProps> = (props) => {
    const {
        virtual = true,
        columns = [],
        dataSource,
        onDownload,
        onRefresh,
        children,
        onChange,
        listData,
        pageSize,
        requestParams,
        setRequestParams,
        paginationPosition = 'default',
        showSetColumn = true,
        mouseEnterDelay = 1,
        setPagesObj,
        rowSelection,
        ...rest
    } = props;

    const [tagsDataSource, setTagsDataSource] = useState<TagItem[]>([]);
    const [columnModal, setColumnModal] = useState<boolean>(false);
    const [columnOption, setColumnOption] = useState<OptionsType[]>([]);
    const [columnValue, setColumnValue] = useState<string[]>([]);
    const [sortField, setSortField] = useState<ObjType>();
    const [columnsConfig, setColumnsConfig] = useState<ColumnsConfigType>({
        all: [],
        visible: [],
    });

    const handleFilter = useCallback(
        (params: ObjType, currentData: TagItem) => {
            const field = currentData.fieldName;
            const tableName = currentData.tableName;
            const oldFields = Object.keys(requestParams?.[tableName]?.[field] || {});
            const newFields = Object.keys(params?.[tableName]?.[field] || {});
            // 多值搜索时提出value和values同时存在的情况
            if (oldFields.includes('value') && newFields.includes('values')) {
                delete requestParams[tableName][field].value;
            } else if (oldFields.includes('values') && newFields.includes('value')) {
                delete requestParams[tableName][field].values;
            }

            requestParams[tableName] = {
                ...requestParams[tableName],
                [field]: {
                    ...requestParams?.[tableName]?.[field],
                    ...params[tableName][field],
                },
            };
            let newRequestParams = { ...requestParams };
            const newData = newRequestParams[tableName][field];
            const isValue =
                newData.values || newData.value || newData.value_end || newData.value === 0 || newData.value_end === 0;
            if (!isValue) {
                if (newData?.order_type && newData?.is_null === 1) {
                    newRequestParams[tableName][field] = {
                        is_null: newData.is_null,
                        is_precision: newData.is_precision,
                        order_type: newData.order_type,
                    };
                } else if (newData?.order_type) {
                    newRequestParams[tableName][field] = {
                        order_type: newData.order_type,
                    };
                } else if (newData?.is_null === 1) {
                    newRequestParams[tableName][field] = {
                        is_null: newData.is_null,
                        is_precision: newData.is_precision,
                    };
                } else {
                    delete newRequestParams[tableName][field];
                }
            }

            const tagIndex = tagsDataSource.findIndex(
                (item) => item.fieldName === field && item.tableName === tableName,
            );
            if (tagIndex === -1) {
                if (isValue || newData.is_null === 1) {
                    tagsDataSource.push(currentData);
                }
            } else {
                if (isValue || newData.is_null === 1) {
                    tagsDataSource[tagIndex] = currentData;
                } else {
                    tagsDataSource.splice(tagIndex, 1);
                }
            }

            setTagsDataSource([...tagsDataSource]);
            setRequestParams({ ...newRequestParams });
            setPagesObj?.({ page: 1, size: 100 }); // 搜索时要还原页码
        },
        [requestParams, tagsDataSource],
    );

    const deleteTag = useCallback(
        (tag: TagItem) => {
            const newData = tagsDataSource.filter((item: TagItem) => item.fieldName !== tag.fieldName);
            if (tag.fieldName && tag.tableName) {
                const { order_type } = requestParams?.[tag.tableName]?.[tag.fieldName] || {};
                if (order_type) {
                    requestParams[tag.tableName][tag.fieldName] = {
                        order_type,
                    };
                } else {
                    delete requestParams[tag.tableName][tag.fieldName];
                }
            }
            setRequestParams({ ...requestParams });
            setTagsDataSource([...newData]);
        },
        [requestParams, tagsDataSource],
    );

    const tableChange: TableProps<any>['onChange'] = (pagination, filters, sorter: any) => {
        const sortMap: ObjType = {
            ascend: {
                order_type: 'ASC',
            },
            descend: {
                order_type: 'DESC',
            },
        } as const;

        let newRequestParams: ObjType = JSON.parse(JSON.stringify(requestParams));

        if (sorter?.field && sorter?.order && sortMap[sorter.order]) {
            const tableName = sorter?.column?.title?.props?.tableName;

            setSortField({
                tableName,
                fieldName: sorter.field,
            });

            if (!newRequestParams.hasOwnProperty(tableName)) {
                newRequestParams[tableName] = {
                    [tableName]: {},
                };
            }
            // 只允许一个字段排序
            for (let j in newRequestParams) {
                for (let k in newRequestParams[j]) {
                    const { order_type } = newRequestParams[j][k];
                    if (order_type && k !== sorter.field) {
                        if (Object.keys(newRequestParams[j][k]).length > 1) {
                            delete newRequestParams[j][k].order_type;
                        } else {
                            delete newRequestParams[j][k];
                        }
                    }
                }
            }

            newRequestParams = {
                ...newRequestParams,
                [tableName]: {
                    ...newRequestParams[tableName],
                    [sorter.field]: {
                        ...newRequestParams[tableName][sorter.field],
                        ...sortMap[sorter.order],
                    },
                },
            };
        } else if (sortField?.tableName && sortField?.fieldName) {
            const { tableName, fieldName } = sortField;
            // 判断是否只有排序字段，有只删除字段，否只删除排序
            if (Object.keys(newRequestParams[tableName][fieldName]).length > 1) {
                delete newRequestParams[tableName][fieldName].order_type;
            } else {
                delete newRequestParams[tableName][fieldName];
            }
        }
        setRequestParams(newRequestParams);
        setPagesObj?.({
            page: pagination.current,
            size: pagination.pageSize,
        });
    };

    const checkboxChange = useCallback((checkedValues: string[]) => {
        setColumnValue(checkedValues);
    }, []);

    const initColumns = useCallback(() => {
        const serialColumn = {
            title: '序号',
            fixed: 'left',
            width: 80,
            align: 'center',
            render: (_: number, __: any, index: number) => pageSize?.size! * (pageSize?.page! - 1) + index + 1,
        };

        const processedColumns = columns.map((item) => {
            // 内容过长时显示省略号并有提示框
            const obj: ObjType = {};
            const { tableName, ...rest } = item.props || {};
            if (!item.render && item.dataIndex) {
                obj.render = (data: any) => {
                    const type: ObjType = data?.type;
                    if (React.isValidElement(data) && ['Popover', 'Tooltip'].includes(type?.displayName)) {
                        return data;
                    }
                    return (
                        <Popover
                            content={data?.label ?? (data === 0 ? data.toString() : data)}
                            mouseEnterDelay={mouseEnterDelay}
                        >
                            <div
                                style={{
                                    // td单元格内边距距离
                                    // 当item.width不存在时scroll属性x一定要给足够的值否则会被遮挡
                                    // width: item.width ? item.width - 10 : 'auto',
                                    width: '100%',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                    margin: '0 auto',
                                }}
                            >
                                {data?.label ?? data}
                            </div>
                        </Popover>
                    );
                };
            }

            if (!Object.keys(rest).length)
                return {
                    ...item,
                    ...obj,
                    align: item?.align || 'center',
                    sorter: item.sorter || !!Object.keys(rest).length,
                };

            return {
                ...item,
                ...obj,
                key: item?.dataIndex,
                sorter: item.sorter || !!item.props,
                align: item?.align || 'center',
                title: (
                    <FilterTitle
                        filterKey={item.dataIndex}
                        filterValue={requestParams[item.props?.tableName]?.[item.dataIndex]}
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
    }, [columns, pageSize, requestParams]);

    useEffect(() => {
        initColumns();
    }, [columns, handleFilter, requestParams, pageSize]);

    const updateVisibleColumns = useCallback(() => {
        setColumnsConfig((prev) => ({
            ...prev,
            visible: prev.all.filter((item) => columnValue.includes(item.dataIndex) || item.fixed),
        }));
        setColumnModal(false);
    }, [columnValue]);

    useEffect(() => {
        if (columnModal) {
            setColumnValue(columnsConfig.visible.map((item) => item.dataIndex).filter(Boolean));
            const options: OptionsType[] = columns.map((item) => ({
                value: item.dataIndex || `${Date.now() + Math.random()}`,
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
                    {showSetColumn && (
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
                    )}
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
            <Tags tagData={tagsDataSource} deleteTag={deleteTag} />
            <Table
                virtual={virtual}
                dataSource={dataSource}
                columns={columnsConfig.visible}
                onChange={tableChange}
                className={style.virtualTable}
                rowKey={rest.rowKey || 'id'}
                rowSelection={rowSelection ? { columnWidth: 48, ...rowSelection } : undefined}
                pagination={{
                    total: listData?.total_size,
                    showTotal: (total) => `共 ${total} 条`,
                    showQuickJumper: true,
                    showSizeChanger: true,
                    pageSizeOptions: ['100', '200', '500', '1000'],
                    pageSize: pageSize?.size,
                    current: pageSize?.page,
                    style:
                        paginationPosition === 'bottom'
                            ? {
                                  position: 'fixed',
                                  right: '50px',
                                  bottom: '0',
                              }
                            : {},
                }}
                {...rest}
            />
            <Modal
                title={'自定义显示列项'}
                open={columnModal}
                onOk={updateVisibleColumns}
                onCancel={() => setColumnModal(false)}
            >
                <div className={style.wraper}>
                    <Checkbox.Group options={columnOption} value={columnValue} onChange={checkboxChange} />
                </div>
            </Modal>
        </div>
    );
};

export default Index;
