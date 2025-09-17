import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseTabs } from '@/uiComponents';
import Button from './button';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams } from '@/utils/tools';
import { tabsStore, receivableManageStore } from '@/stores';
import { columnsMap, activeKeyMap, labelMap } from './data';

const typeStoreMap: Record<string, any> = {
    apply: {
        detail: 'badDebtApplyDetail',
        setData: receivableManageStore.setBadDebtApply,
    },
    review: {
        detail: 'badDebtReviewDetail',
        setData: receivableManageStore.setBadDebtReview,
    },
};

interface IProps {
    type: string;
}

const Index = ({ type }: IProps) => {
    const { addTabKeys } = tabsStore;
    const [activeKey, setActiveKey] = useState<string>('0');
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    useEffect(() => {
        badDebtApplyAuditList();
    }, [activeKey, pagesObj, requestParams]);

    // 合同列表
    const badDebtApplyAuditList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.badDebtApplyAuditList + activeKeyMap[type][activeKey], {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: requestParams,
            // data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.p_baddebt.id };
                columnsMap[type].forEach((subItem: ObjType) => {
                    if (subItem.dataIndex === 'application_code') {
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
            <span className="global-highlight-entrance" onClick={() => goDetail(item.p_baddebt.id)}>
                {item[subItem.props.tableName][subItem.alias || subItem.dataIndex]}
            </span>
        );
    };
    // 去详情
    const goDetail = (id: string) => {
        typeStoreMap[type].setData({
            id,
            type,
            list: badDebtApplyAuditList,
            disabled: activeKey === '1',
        });
        addTabKeys(typeStoreMap[type].detail);
    };

    const tabChange = (key: string) => {
        // const params = JSON.parse(JSON.stringify(requestParams));
        // params.m_contract.return_status.value = Number(key);
        setActiveKey(key);
        // setRequestParams(params);
    };

    // 复选框事件
    const onSelectChange = useCallback((selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    }, []);

    const tableItem = useMemo(() => {
        return (
            <Table
                style={{ marginTop: '20px' }}
                columns={columnsMap[type]}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                paginationPosition={'bottom'}
                scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={badDebtApplyAuditList}
                onDownload={downloadChange({
                    api: apiMap.badDebtApplyAuditListExport + activeKeyMap[type][activeKey],
                    databaseTable: 'p_baddebt',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams,
                    //    requestParams: handleRequestParams(requestParams, fieldsMap),
                })}
            >
                <Button
                    activeKey={activeKey}
                    type={type}
                    selectedRowKeys={selectedRowKeys}
                    list={badDebtApplyAuditList}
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
                        key: '0',
                        label: labelMap[type].submit,
                        children: tableItem,
                    },
                    {
                        key: '1',
                        label: labelMap[type].submited,
                        children: tableItem,
                    },
                ]}
            />
        </div>
    );
};
export default Index;
