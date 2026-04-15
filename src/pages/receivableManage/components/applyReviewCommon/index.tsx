import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseTabs } from '@/uiComponents';
import Button from './button';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams } from '@/utils/tools';
import { tabsStore, receivableManageStore, saleReceivableManageStore } from '@/stores';
import { columnsMap, activeKeyMap, labelMap } from './data';

const scrollX: ObjType = {
    apply: {
        0: 1830,
        1: 1830,
    },
    review: {
        0: 1830,
        1: 1830,
    },
};
const typeStoreMap: Record<string, any> = {
    business: {
        apply: {
            detail: 'badDebtApplyDetail',
            setData: receivableManageStore.setBadDebtApply,
        },
        review: {
            detail: 'badDebtReviewDetail',
            setData: receivableManageStore.setBadDebtReview,
        },
    },
    sale: {
        apply: {
            detail: 'saleBadDebtApplyDetail',
            setData: saleReceivableManageStore.setSaleBadDebtApply,
        },
        review: {
            detail: 'saleBadDebtReviewDetail',
            setData: saleReceivableManageStore.setSaleBadDebtReview,
        },
    },
};

interface IProps {
    module: string;
    type: string;
}

const Index = ({ module, type }: IProps) => {
    const { addTabKeys } = tabsStore;
    const [activeKey, setActiveKey] = useState<string>('0');
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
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
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.p_baddebt.id };
                columnsMap[type][activeKey].forEach((subItem: ObjType) => {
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
            <span className="global-highlight-entry" onClick={() => goDetail(item.p_baddebt.id)}>
                {item[subItem.props.tableName][subItem.alias || subItem.dataIndex]}
            </span>
        );
    };
    // 去详情
    const goDetail = (id: string) => {
        typeStoreMap[module][type].setData({
            id,
            type,
            activeKey,
            workflow_node: 2100,
            list: badDebtApplyAuditList,
        });
        addTabKeys(typeStoreMap[module][type].detail);
    };

    const tabChange = (key: string) => {
        setActiveKey(key);
        setLoading(false);
        setListData(undefined);
        setRequestParams({});
        setPagesObj({ page: 1, size: 100 });
        setDataSource([]);
        setSelectedRowKeys([]);
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[]) => {
        setSelectedRowKeys(selectedRowKeys);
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
                scroll={{ x: 1830, y: screen.availHeight - 480 }}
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
                })}
            >
                <Button
                    module={module}
                    type={type}
                    activeKey={activeKey}
                    pageData={typeStoreMap[module][type]}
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
                        label: labelMap[type].submitted,
                        children: tableItem,
                    },
                ]}
            />
        </div>
    );
};
export default Index;
