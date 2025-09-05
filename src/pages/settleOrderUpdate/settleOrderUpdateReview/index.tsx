import React, { useCallback, useEffect, useState } from 'react';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { columns } from './data';
import { tabsStore, settlementManageStore } from '@/stores';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const { setSettlementChangeReview } = settlementManageStore;
    const [activeKey, setActiveKey] = useState<string>('1');
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        p_settlementchangetask: {
            data_status: {
                value: 0,
                is_null: -1,
                is_precision: 1,
            },
        },
        pl_operaterecord: {
            operate_type: {
                value: 1133,
                is_null: -1,
                is_precision: 1,
            },
            tab_status: {
                value: 210,
                is_null: -1,
                is_precision: 1,
            },
        },
    });

    // 待结算列表
    const getReviewList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getSettlementChangeList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.p_settlement.id,
                        task_code: (
                            <span
                                style={{
                                    cursor: 'pointer',
                                    color: '#4099ff',
                                }}
                                onClick={() => {
                                    setSettlementChangeReview({
                                        id: item.p_settlement.id,
                                        disabled: activeKey === '2',
                                        change_type: item.p_settlementchangetask.change_type?.value,
                                        list: getReviewList,
                                    });
                                    addTabKeys('settlementChangeReviewDetail');
                                }}
                            >
                                {item.p_settlementchangetask.task_code}
                            </span>
                        ),
                        status: item.p_settlementchangetask.status,
                        change_type: item.p_settlementchangetask.change_type,
                        settlement_code: item.p_settlement.settlement_code,
                        business_name: item.p_settlementchangetask.business_name,
                        insert_username: item.p_settlementchangetask.insert_username,
                        remark: item.p_settlementchangetask.remark,
                        insert_time: item.p_settlementchangetask.insert_time,
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams, activeKey]);

    const downloadList = async () => {
        try {
            const { status, data } = await request.post(apiMap.exportWaitSettleList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            if (status.value === 200) {
                window.open(data.url, '_self');
            }
        } catch (err) {
            console.log(err);
        }
    };

    const tabChange = useCallback((key: string) => {
        setActiveKey(key);
        setSelectedRowKeys([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
        setRequestParams({
            p_settlementchangetask: {
                data_status: {
                    value: 0,
                    is_null: -1,
                    is_precision: 1,
                },
            },
            pl_operaterecord: {
                operate_type: {
                    value: 1133,
                    is_null: -1,
                    is_precision: 1,
                },
                tab_status: {
                    value: key === '1' ? 210 : 211,
                    is_null: -1,
                    is_precision: 1,
                },
            },
        });
    }, []);

    const onSelectChange = useCallback((selectedRowKeys: any) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const tabItems = [
        {
            key: '1',
            label: '待审核',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getReviewList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                />
            ),
        },
        {
            key: '2',
            label: '已审核',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getReviewList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1000, y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                />
            ),
        },
    ];

    useEffect(() => {
        withLoading(getReviewList());
    }, [activeKey, pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
