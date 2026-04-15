import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { contractManageStore, tabsStore } from '@/stores';
import BaseModalButton from '@/components/baseModalButton';
import SendBill from '@/pages/contractManagement/components/sendBill';
import { columns } from './data';
import { message } from 'antd';
import { viewStatement } from '@/utils/request';
import { getPermission } from '@/utils/tools';

const Index = () => {
    const { setBillReviewDetail } = contractManageStore;
    const { addTabKeys } = tabsStore;
    const [activeKey, setActiveKey] = useState<string>('1');
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        // p_statement: {
        //     approval_state: {
        //         value: 0,
        //         is_null: -1,
        //         is_precision: 1,
        //     },
        // },
        pl_operaterecord: {
            tab_status: {
                value: -1,
                is_null: -1,
                is_precision: 1,
            },
            operate_type: {
                value: 1011,
                is_null: -1,
                is_precision: 1,
            },
        },
    });

    // 待审核列表
    const getWaitReviewList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getStatementInfoList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                setListData(data);
                const dataArr: ObjType[] = data.result.map((item: any) => {
                    return {
                        ...item.p_statement,
                        operate_remark: item.pl_operaterecord.operate_remark,
                        operate_time: item.pl_operaterecord.operate_time,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                    };
                });
                setDataSource(dataArr);
            }
        } catch (error) {
            console.log(error);
        }
    }, [pagesObj, requestParams]);

    // 已发送列表
    const getSendList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getStatementSendInfoList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                setListData(data);
                const dataArr: ObjType[] = data.result.map((item: ObjType) => {
                    return item.p_statereportrecord;
                });
                setDataSource(dataArr);
            }
        } catch (error) {
            console.log(error);
        }
    }, [pagesObj, requestParams]);

    const gotoReviewDetail = () => {
        if (selectedRowKeys.length !== 1) {
            message.warning('请选择一条要查看的单子');
            return;
        }
        setBillReviewDetail({
            type: 'edit',
            ids: selectedRowKeys,
        });
        setTimeout(() => {
            addTabKeys('billReviewDetail');
        });
    };

    const tabChange = useCallback((key: string) => {
        setActiveKey(key);
        setRequestParams({});
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setPagesObj({
            page: 1,
            size: 100,
        });

        const submitStatus = {
            // p_statement: {
            //     approval_state: {
            //         value: key === '1' ? 0 : 1,
            //         is_null: -1,
            //         is_precision: 1,
            //     },
            // },
            pl_operaterecord: {
                tab_status: {
                    value: key === '1' ? -1 : 0,
                    is_null: -1,
                    is_precision: 1,
                },
                operate_type: {
                    value: 1011,
                    is_null: -1,
                    is_precision: 1,
                },
            },
        };

        const PARAM_MAP: Record<string, ObjType> = {
            '1': submitStatus,
            '2': submitStatus,
            '3': {
                p_statereportrecord: {},
            },
        };

        if (PARAM_MAP[key]) setRequestParams(PARAM_MAP[key]);
    }, []);

    const onSelectChange = useCallback((selectedRowKeys: string[], selectedRows: ObjType[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    }, []);

    // 对账单预览
    const billPreviewChange = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择要预览的对账单！');
            return;
        } else if (selectedRowKeys.length > 1) {
            message.warning('只能选择一条对账单进行预览！');
            return;
        }
        viewStatement({
            ids: selectedRowKeys,
            isOpen: true,
        });
    };

    const tabItems = useMemo(() => {
        return [
            {
                key: '1',
                label: '待审核',
                children: (
                    <Table
                        style={{ marginTop: '20px' }}
                        columns={columns('1', getWaitReviewList)}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getWaitReviewList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        scroll={{ x: 2920, y: screen.availHeight - 480 }}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange as any,
                        }}
                        setPagesObj={setPagesObj}
                    >
                        {getPermission('pms_business_contract_audit_approve') && (
                            <BaseButton
                                type="cancel"
                                style={{ marginRight: '10px' }}
                                onClick={gotoReviewDetail}
                                icon="icon-statement_review"
                            >
                                审核
                            </BaseButton>
                        )}
                        {getPermission('pms_business_contract_audit_reject') && (
                            <BaseModalButton
                                buttonType={'danger'}
                                buttonName={'退回'}
                                buttonIcon={'icon-statement_recall'}
                                modalTitleIcon={'icon-red_statement_recall'}
                                modalTitle={'退回操作'}
                                modalText={'确定退回吗？'}
                                requestUrl={apiMap.retract}
                                is_remark={true}
                                inputField={'remark'}
                                otherParams={{ node: 'approval' }}
                                selectedKeys={selectedRowKeys}
                                operateText={'退回'}
                                refreshList={getWaitReviewList}
                                resetKeys={() => setSelectedRowKeys([])}
                            />
                        )}
                    </Table>
                ),
            },
            {
                key: '2',
                label: '已审核',
                children: (
                    <Table
                        style={{ marginTop: '20px' }}
                        columns={columns('2', getWaitReviewList)}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getWaitReviewList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange as any,
                        }}
                        setPagesObj={setPagesObj}
                        scroll={{ x: 2920, y: screen.availHeight - 480 }}
                    >
                        {getPermission('pms_business_contract_audit_send') && (
                            <SendBill
                                text="发送对账单"
                                okText="发送对账单操作"
                                selectedRowKeys={selectedRowKeys}
                                biz_src="contract_statement"
                                buttonStyle={{ marginRight: 10 }}
                            />
                        )}
                        {getPermission('pms_business_contract_audit_preview') && (
                            <BaseButton
                                type="cancel"
                                icon="icon-statement_refer"
                                style={{ marginRight: '10px' }}
                                onClick={billPreviewChange}
                            >
                                预览对账单
                            </BaseButton>
                        )}
                        {getPermission('pms_business_contract_audit_export') && (
                            <BaseButton type="cancel" icon="icon-statement_export" style={{ marginRight: '10px' }}>
                                导出对账单
                            </BaseButton>
                        )}
                        {getPermission('pms_business_contract_audit_reverse') && (
                            <BaseButton type="cancel" icon="icon-statement_review">
                                反审核
                            </BaseButton>
                        )}
                    </Table>
                ),
            },
            {
                key: '3',
                label: '已发送',
                children: (
                    <Table
                        style={{ marginTop: '20px' }}
                        columns={columns('3')}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        onRefresh={getSendList}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange as any,
                        }}
                        setPagesObj={setPagesObj}
                        scroll={{ x: 2980, y: screen.availHeight - 480 }}
                    >
                        {getPermission('pms_business_contract_audit_export') && (
                            <BaseButton type="cancel" icon="icon-statement_export">
                                导出对账单
                            </BaseButton>
                        )}
                    </Table>
                ),
            },
        ];
    }, [dataSource, columns, loading, setPagesObj, selectedRowKeys, pagesObj, listData]);

    const getTableList = () => {
        const DATA_MAP: Record<string, () => Promise<void>> = {
            '1': getWaitReviewList,
            '2': getWaitReviewList,
            '3': getSendList,
        };
        if (DATA_MAP[activeKey]) {
            withLoading(DATA_MAP[activeKey]());
        }
    };

    useEffect(() => {
        getTableList();
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
