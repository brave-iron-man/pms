import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import BaseModalButton from '@/components/baseModalButton';
import { columns } from './data';
import CreateApplyButton from './createApplyButton';
import { getPermission } from '@/utils/tools';

interface Props {
    page?: string;
}

const codeMap: ObjType = {
    creditAmountApply: {
        apply: 'pms_business_credit_apply_create',
        submit: 'pms_business_credit_apply_submit',
        delete: 'pms_business_credit_apply_delete',
        withdraw: 'pms_business_credit_apply_withdraw',
    },
    saleCreditAmountApply: {
        apply: 'pms_sale_credit_apply_apply',
        submit: 'pms_sale_credit_apply_submit',
        delete: 'pms_sale_credit_apply_delete',
        withdraw: 'pms_sale_credit_apply_withdraw',
    },
};

const Index = ({ page = 'creditAmountApply' }: Props) => {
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
        // p_credittask: {
        //     process_state: {
        //         values: [0, -1, -2],
        //         is_null: -1,
        //         is_precision: 1,
        //     },
        // },
    });

    // 待提交列表
    const getWaitSubmitList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getApplyCreditTaskList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                console.log(data);
                // 安全检查：确保data和data.result存在且为数组
                const dataArr =
                    data && Array.isArray(data.result)
                        ? data.result.map((item: ObjType) => {
                              return {
                                  id: item?.p_credittask?.id || '',
                                  flow_no: item?.p_credittask?.flow_no || '',
                                  approval_state: item?.p_credittask?.approval_state || '',
                                  credit_type: item?.p_credittask?.credit_type || '',
                                  apply_user: item?.p_credittask?.apply_user || '',
                                  contract_code: item?.m_contract?.contract_code || '',
                                  name_cn: item?.m_contact?.name_cn || '',
                                  group_name: item?.m_group?.group_name || '',
                                  customer_name: item?.m_customer?.name_cn || '',
                                  apply_credit_amount: item?.p_credittask?.apply_credit_amount || 0,
                                  storage_code: item?.l_sampleorder?.storage_code || '',
                                  task_code: item?.o_proposaltask?.task_code || '',
                                  apply_reason: item?.p_credittask?.apply_reason || '',
                                  operate_user_name: item?.pl_operaterecord?.operate_user_name || '',
                                  operate_remark: item?.pl_operaterecord?.operate_remark || '',
                                  operate_time: item?.pl_operaterecord?.operate_time || '',
                              };
                          })
                        : [];
                setListData(data);
                setDataSource(dataArr);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams]);

    // 已提交列表
    const getSubmitedList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getCreditTaskList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                setListData(data);
                // 安全检查：确保data和data.result存在且为数组
                const dataArr: ObjType[] =
                    data && Array.isArray(data.result)
                        ? data.result.map((item: any) => {
                              return {
                                  id: item?.p_credittask?.id || '',
                                  flow_no: item?.p_credittask?.flow_no || '',
                                  approval_state: item?.p_credittask?.approval_state || '',
                                  credit_type: item?.p_credittask?.credit_type || '',
                                  apply_user: item?.p_credittask?.apply_user || '',
                                  contract_code: item?.p_creditcontract?.contract_code || '',
                                  part_a_company: item?.p_creditcontract?.part_a_company || '',
                                  group_name: item?.p_creditcontract?.group_name || '',
                                  //   contact_name: item?.p_creditcontract?.name_cn || '',
                                  apply_credit_amount: item?.p_credittask?.apply_credit_amount || 0,
                                  storage_code: item?.p_creditcontract?.storage_code || '',
                                  task_code: item?.p_creditcontract?.task_code || '',
                                  apply_reason: item?.p_credittask?.apply_reason || '',
                                  operate_user_name: item?.pl_operaterecord?.operate_user_name || '',
                                  operate_remark: item?.pl_operaterecord?.operate_remark || '',
                                  operate_time: item?.pl_operaterecord?.operate_time || '',
                                  //   name_cn: item?.m_contract?.name_cn || '',
                                  name_cn: item?.m_contact?.name_cn || '',
                              };
                          })
                        : [];
                setDataSource(dataArr);
            }
        } catch (error) {
            console.log(error);
        }
    }, [pagesObj, requestParams]);

    const tabChange = useCallback((key: string) => {
        setActiveKey(key);
        setRequestParams({});
        setSelectedRowKeys([]);
        setPagesObj({
            page: 1,
            size: 100,
        });

        const PARAM_MAP: Record<string, ObjType> = {
            // 后端要求去掉为了统一状态（审批流）
            '1': {
                // p_credittask: {
                //     process_state: {
                //         values: [0, -1, -2],
                //         is_null: -1,
                //         is_precision: 1,
                //     },
                // },
            },
            '2': {
                // p_credittask: {
                //     process_state: {
                //         value: 1,
                //         is_null: -1,
                //         is_precision: 1,
                //     },
                // },
                pl_operaterecord: {
                    tab_status: {
                        value: 0,
                        is_null: -1,
                        is_precision: 1,
                    },
                    operate_type: {
                        value: 1031,
                        is_null: -1,
                        is_precision: 1,
                    },
                },
            },
        };

        if (PARAM_MAP[key]) setRequestParams(PARAM_MAP[key]);
    }, []);

    const onSelectChange = useCallback((selectedRowKeys: any) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const tabItems = [
        {
            key: '1',
            label: '待提交',
            children: (
                <Table
                    columns={columns('1', page, getWaitSubmitList)}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getWaitSubmitList}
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
                >
                    {getPermission('pms_business_credit_apply_create') && (
                        <CreateApplyButton page={page} list={getWaitSubmitList} />
                    )}
                    {getPermission('pms_business_credit_apply_submit') && (
                        <BaseModalButton
                            buttonType={'cancel'}
                            buttonName={'提交'}
                            buttonIcon={'icon-statement_submit'}
                            modalTitleIcon={'icon-statement_submit'}
                            modalTitle={'提交操作'}
                            modalText={'确定要把单据提交到下一个页面吗？'}
                            requestUrl={apiMap.submitCreditTask}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getWaitSubmitList}
                            selectedKeys={selectedRowKeys}
                            operateText={'提交'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                    {getPermission('pms_business_credit_apply_delete') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'删除'}
                            buttonIcon={'icon-del1'}
                            modalTitleIcon={'icon-del1'}
                            modalTitle={'删除操作'}
                            modalText={'确定要删除此单据吗？'}
                            requestUrl={apiMap.delCreditTask}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getWaitSubmitList}
                            selectedKeys={selectedRowKeys}
                            operateText={'删除'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '2',
            label: '已提交',
            children: (
                <Table
                    columns={columns('2', page, getSubmitedList)}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getSubmitedList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    rowSelection={{
                        type: 'radio',
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                    scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                >
                    {getPermission('pms_business_credit_apply_withdraw') && (
                        <BaseModalButton
                            buttonType={'cancel'}
                            buttonName={'撤回'}
                            buttonIcon={'icon-statement_submit'}
                            modalTitleIcon={'icon-statement_submit'}
                            modalTitle={'撤回操作'}
                            modalText={'确定要把单据撤回吗？'}
                            requestUrl={apiMap.creditRetract}
                            otherParams={{ node: 'apply' }}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getSubmitedList}
                            selectedKeys={selectedRowKeys}
                            operateText={'撤回'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
    ];

    const getTableList = () => {
        const DATA_MAP: Record<string, () => Promise<void>> = {
            '1': getWaitSubmitList,
            '2': getSubmitedList,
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
