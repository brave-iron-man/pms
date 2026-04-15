import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseTabs } from '@/uiComponents';
import Button from './button';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams } from '@/utils/tools';
import { advanceManageStore, saleAdvanceManageStore, tabsStore } from '@/stores';
import { fieldsMap, columnsMap, operateType, labelMap } from './data';

interface Props {
    module: string;
    type: string;
}

const typeMap: ObjType = {
    business: {
        apply: {
            detail: 'advanceClaimApplyDetail',
            setData: advanceManageStore.setAdvanceClaimApply,
        },
        review: {
            detail: 'advanceClaimReviewDetail',
            setData: advanceManageStore.setAdvanceClaimReview,
        },
    },
    sale: {
        apply: {
            detail: 'saleAdvanceClaimApplyDetail',
            setData: saleAdvanceManageStore.setSaleAdvanceClaimApply,
        },
        review: {
            detail: 'saleAdvanceClaimReviewDetail',
            setData: saleAdvanceManageStore.setSaleAdvanceClaimReview,
        },
    },
};
const Index = ({ type, module }: Props) => {
    const { addTabKeys } = tabsStore;
    const [activeKey, setActiveKey] = useState<string>('-1');
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        pl_operaterecord: {
            operate_type: {
                is_null: -1,
                is_precision: 1,
                value: operateType[type],
            },
            tab_status: { is_null: -1, is_precision: 1, value: Number(activeKey) },
            operate_time: { order_type: 'DESC' },
        },
    });

    useEffect(() => {
        getAdvanceList();
    }, [activeKey, pagesObj, requestParams]);

    // 合同列表
    const getAdvanceList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.getAdvanceList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.p_advances.id };
                columnsMap[type][activeKey].forEach((subItem: ObjType) => {
                    if (subItem.dataIndex === 'flow_no') {
                        obj[subItem.dataIndex] = addHighlightEntrance(item, subItem);
                    } else {
                        obj[subItem.dataIndex] = item[subItem.props.tableName][subItem.alias || subItem.dataIndex];
                    }
                });
                arr.push(obj);
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(arr);
        setSelectedRowKeys([]);
        setListData(data);
    };

    const addHighlightEntrance = (item: ObjType, subItem: ObjType) => {
        return (
            <span className="global-highlight-entry" onClick={() => goDetail(item.p_advances.id)}>
                {item[subItem.props.tableName][subItem.alias || subItem.dataIndex]}
            </span>
        );
    };

    const goDetail = (id: string) => {
        typeMap[module][type].setData({
            id,
            type,
            activeKey,
            list: getAdvanceList,
            workflow_node: 1800,
        });
        addTabKeys(typeMap[module][type].detail);
    };

    const tabChange = (key: string) => {
        const params = JSON.parse(JSON.stringify(requestParams));
        params.pl_operaterecord.tab_status.value = Number(key);
        setActiveKey(key);
        setRequestParams(params);
        setSelectedRowKeys([]);
        setDataSource([]);
        setListData(undefined);
        setPagesObj({
            page: 1,
            size: 100,
        });
        setLoading(false);
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    };

    const tableItem = useMemo(() => {
        return (
            <Table
                style={{ marginTop: '20px' }}
                columns={columnsMap[type][activeKey]}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                paginationPosition={'bottom'}
                scroll={{ x: 3340, y: screen.availHeight - 480 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={getAdvanceList}
                onDownload={downloadChange({
                    api: apiMap.getAdvanceListExport,
                    databaseTable: 'p_advances',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams: handleRequestParams(requestParams, fieldsMap),
                })}
            >
                <Button
                    type={type}
                    module={module}
                    typeMap={typeMap}
                    activeKey={activeKey}
                    selectedRowKeys={selectedRowKeys}
                    list={getAdvanceList}
                />
            </Table>
        );
    }, [activeKey, loading, pagesObj, requestParams, dataSource, selectedRowKeys]);

    return (
        <div className="global-container">
            <BaseTabs
                activeKey={activeKey}
                onChange={tabChange}
                items={[
                    {
                        key: '-1',
                        label: labelMap[type].submit,
                        children: tableItem,
                    },
                    {
                        key: '0',
                        label: labelMap[type].submitted,
                        children: tableItem,
                    },
                ]}
            />
        </div>
    );
};
export default Index;
