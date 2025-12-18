import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseTabs } from '@/uiComponents';
import Button from './button';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams, getItem } from '@/utils/tools';
import { operateType, pageDetailMap } from '@/pages/addedValueManage/data';
import { addValueManageStore, saleAddValueManageStore, tabsStore } from '@/stores';
import { columsMap, fieldsMap } from './data';

const typeMap: Record<string, any> = {
    business: {
        review: {
            title: '增值启用审核详情',
            detail: pageDetailMap['business'].review,
            setData: addValueManageStore.setAddValueReview,
        },
        changeReview: {
            title: '增值变更审核详情',
            detail: pageDetailMap['business'].changeReview,
            setData: addValueManageStore.setAddValueChangeReview,
        },
    },
    sale: {
        review: {
            title: '增值启用审核详情',
            detail: pageDetailMap['sale'].review,
            setData: saleAddValueManageStore.setSaleAddValueReview,
        },
        changeReview: {
            title: '增值变更审核详情',
            detail: pageDetailMap['salesale'].changeReview,
            setData: saleAddValueManageStore.setSaleAddValueChangeReview,
        },
    },
};

const getDefaultParams = ({ page, activeKey }: ObjType) => {
    return {
        pl_operaterecord: {
            operate_type: {
                is_null: -1,
                is_precision: 1,
                value: operateType[page],
            },
            tab_status: {
                is_null: -1,
                is_precision: 1,
                value: Number(activeKey), // -1 待处理, 0 已处理
            },
            operate_time: {
                order_type: 'DESC',
            },
        },
    };
};

type Props = {
    page: string;
    module?: string;
};
const Index = ({ page, module = 'business' }: Props) => {
    const { addTabKeys } = tabsStore;
    const [activeKey, setActiveKey] = useState<string>('-1');
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>(getDefaultParams({ page, activeKey }));

    useEffect(() => {
        applyPage();
    }, [activeKey, pagesObj, requestParams]);

    // 合同列表
    const applyPage = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.applyPage, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.p_increment.id };
                columsMap[page].forEach((subItem: ObjType) => {
                    if (page !== 'disabledReview' && subItem.dataIndex === 'flow_no') {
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
            <span
                className="global-highlight-entry"
                onClick={() => goDetail(item.p_increment.id, item.m_contract.contract_code)}
            >
                {item[subItem.props.tableName][subItem.alias || subItem.dataIndex]}
            </span>
        );
    };
    // 去详情
    const goDetail = (id: string, contract_code: string) => {
        if (['review', 'changeReview'].includes(page) && id) {
            console.log(activeKey);
            console.log(page);
            typeMap[module][page].setData({
                id,
                page,
                contract_code,
                activeKey,
                list: applyPage,
                title: typeMap[module][page].title,
            });
            setTimeout(() => addTabKeys(typeMap[module][page]?.detail));
        }
    };
    const tabChange = (key: string) => {
        setActiveKey(key);
        setSelectedRowKeys([]);
        setListData(undefined);
        setDataSource([]);
        setLoading(false);
        setPagesObj({
            page: 1,
            size: 100,
        });
        setRequestParams(getDefaultParams({ page, activeKey: key }));
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
    };

    const tableItem = useMemo(() => {
        return (
            <Table
                style={{ marginTop: '20px' }}
                columns={columsMap[page]}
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
                onRefresh={applyPage}
                onDownload={downloadChange({
                    api: apiMap.applyPageExport,
                    databaseTable: 'p_increment',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams: handleRequestParams(requestParams, fieldsMap),
                })}
            >
                <Button page={page} activeKey={activeKey} selectedRowKeys={selectedRowKeys} list={applyPage} />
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
                        label: '待审核',
                        children: tableItem,
                    },
                    {
                        key: '0',
                        label: '已审核',
                        children: tableItem,
                    },
                ]}
            />
        </div>
    );
};
export default Index;
