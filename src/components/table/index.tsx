import { Table, TableProps, Tooltip, Modal, Checkbox } from 'antd';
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
        setPagesObj,
        ...rest
    } = props;

    const [tagsDataSource, setTagsDataSource] = useState<TagItem[]>([]);
    const [columnModal, setColumnModal] = useState<boolean>(false);
    const [columnOption, setColumnOption] = useState<OptionsType[]>([]);
    const [columnValue, setColumnValue] = useState<string[]>([]);
    const [targetFilter, setTargetFilter] = useState<TagItem>();
    const [sortField, setSortField] = useState<ObjType>();
    const [columnsConfig, setColumnsConfig] = useState<ColumnsConfigType>({
        all: [],
        visible: [],
    });

    const handleFilter = useCallback(
        (params: ObjType, currentData: TagItem) => {
            requestParams[currentData.tableName] = {
                ...requestParams[currentData.tableName],
                [currentData.fieldName]: params[currentData.tableName][currentData.fieldName],
            };
            setRequestParams({ ...requestParams });
            setTargetFilter(currentData);
            setPagesObj?.({ page: 1, size: 100 }); // 搜索时要还原页码
        },
        [requestParams, tagsDataSource]
    );

    const deleteTag = useCallback(
        (tag: TagItem) => {
            const newData = tagsDataSource.filter((item: TagItem) => item.fieldName !== tag.fieldName);
            requestParams[tag.tableName][tag.fieldName] = undefined;
            setTargetFilter(undefined);
            setRequestParams({ ...requestParams });
            setTagsDataSource([...newData]);
        },
        [requestParams, tagsDataSource]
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
            delete newRequestParams[tableName][fieldName].order_type;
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
            width: 50,
            align: 'center',
            render: (_: number, __: any, index: number) => pageSize?.size! * (pageSize?.page! - 1) + index + 1,
        };

        const processedColumns = columns.map((item) => {
            // 内容过长时显示省略号并有提示框
            const obj: ObjType = {};
            if (item.ellipsis && !item.render) {
                obj.render = (text: string) => text && <Tooltip title={text}>{text}</Tooltip>;
            }
            if (!item.props)
                return {
                    ...item,
                    ...obj,
                    sorter: !!item.props,
                    align: item?.align || 'center',
                };

            return {
                ...item,
                ...obj,
                sorter: !!item.props,
                key: item?.dataIndex,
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

    useEffect(() => {
        if (targetFilter) {
            setTagsDataSource((preTagsDataSource) => {
                const result: TagItem[] = [];
                const idx = preTagsDataSource.findIndex((item: TagItem) => item.fieldName === targetFilter.fieldName);
                if (idx === -1) {
                    result.push(targetFilter);
                } else {
                    result[idx] = targetFilter;
                }
                return [...result];
            });
        }
    }, [targetFilter, requestParams]);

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
                dataSource={dataSource}
                columns={columnsConfig.visible}
                onChange={tableChange}
                className={style.virtualTable}
                rowKey={rest.rowKey || 'id'}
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
