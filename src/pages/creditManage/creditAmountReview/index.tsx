import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import BaseModalButton from '@/components/baseModalButton';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

interface Props {
    page?: string;
}

const codeMap: ObjType = {
    creditAmountReview: {
        pass: 'pms_business_credit_audit_approve',
        return: 'pms_business_credit_audit_reject',
    },
    saleCreditAmountReview: {
        pass: 'pms_sale_credit_audit_pass',
        return: 'pms_sale_credit_audit_return',
    },
};

const Index = ({ page = 'creditAmountReview' }: Props) => {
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
        // 后端要求去掉为了统一状态（审批流）
        // p_credittask: {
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
                value: 1032,
                is_null: -1,
                is_precision: 1,
            },
        },
    });

    // 待审核列表
    const getWaitReviewList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getCreditTaskList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                setListData(data);
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.p_credittask.id,
                        flow_no: item.p_credittask.flow_no,
                        approval_state: item?.p_credittask?.approval_state || '',
                        credit_type: item.p_credittask.credit_type,
                        apply_user: item.p_credittask.apply_user,
                        contract_code: item.p_creditcontract.contract_code,
                        part_a_company: item.p_creditcontract.part_a_company,
                        group_name: item.p_creditcontract.group_name,
                        contact_name: item.p_creditcontract.contact_name,
                        apply_credit_amount: item.p_credittask.apply_credit_amount,
                        storage_code: item.p_creditcontract.storage_code,
                        task_code: item.p_creditcontract.task_code,
                        apply_reason: item.p_credittask.apply_reason,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_remark: item.pl_operaterecord.operate_remark,
                        operate_time: item.pl_operaterecord.operate_time,
                        name_cn: item.m_contact.name_cn,
                    };
                });
                setDataSource(dataArr);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams]);

    // 已审核列表
    const getReviewedList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getCreditTaskList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                setListData(data);
                const dataArr: ObjType[] = data.result.map((item: any) => {
                    return {
                        id: item.p_credittask.id,
                        flow_no: item.p_credittask.flow_no,
                        approval_state: item.p_credittask.approval_state,
                        credit_type: item.p_credittask.credit_type,
                        apply_user: item.p_credittask.apply_user,
                        contract_code: item.p_creditcontract.contract_code,
                        part_a_company: item.p_creditcontract.part_a_company,
                        group_name: item.p_creditcontract.group_name,
                        name_cn: item.m_contact.name_cn,
                        apply_credit_amount: item.p_credittask.apply_credit_amount,
                        storage_code: item.p_creditcontract.storage_code,
                        task_code: item.p_creditcontract.task_code,
                        apply_reason: item.p_credittask.apply_reason,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_remark: item.pl_operaterecord.operate_remark,
                        operate_time: item.pl_operaterecord.operate_time,
                    };
                });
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

        const reviewStatus = {
            // 后端要求去掉为了统一状态（审批流）
            // p_credittask: {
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
                    value: 1032,
                    is_null: -1,
                    is_precision: 1,
                },
            },
        };

        const PARAM_MAP: Record<string, ObjType> = {
            '1': reviewStatus,
            '2': reviewStatus,
        };

        if (PARAM_MAP[key]) setRequestParams(PARAM_MAP[key]);
    }, []);

    const onSelectChange = useCallback((selectedRowKeys: any) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const tabItems = useMemo(() => {
        return [
            {
                key: '1',
                label: '待审核',
                children: (
                    <Table
                        style={{ marginTop: '20px' }}
                        columns={columns('1', page, getWaitReviewList)}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getWaitReviewList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        scroll={{ x: 2240, y: screen.availHeight - 480 }}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                    >
                        {getPermission(codeMap[page].pass) && (
                            <BaseModalButton
                                buttonType={'cancel'}
                                buttonName={'审核通过'}
                                buttonIcon={'icon-statement_review'}
                                modalTitleIcon={'icon-blue_statement_review'}
                                modalTitle={'审核操作'}
                                modalText={'确定审核通过此单据吗？'}
                                requestUrl={apiMap.creditApproval}
                                is_remark={true}
                                inputField={'remark'}
                                refreshList={getWaitReviewList}
                                selectedKeys={selectedRowKeys}
                                operateText={'审核'}
                                resetKeys={() => setSelectedRowKeys([])}
                            />
                        )}
                        {getPermission(codeMap[page].return) && (
                            <BaseModalButton
                                buttonType={'danger'}
                                buttonName={'退回'}
                                buttonIcon={'icon-statement_recall'}
                                modalTitleIcon={'icon-red_statement_recall'}
                                modalTitle={'退回操作'}
                                modalText={'确定要退回此单据吗？'}
                                requestUrl={apiMap.creditRetract}
                                is_remark={true}
                                inputField={'remark'}
                                otherParams={{
                                    node: 'approval',
                                }}
                                refreshList={getWaitReviewList}
                                selectedKeys={selectedRowKeys}
                                operateText={'退回'}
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
                        columns={columns('2', page)}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getReviewedList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                        scroll={{ x: 2340, y: screen.availHeight - 480 }}
                    ></Table>
                ),
            },
        ];
    }, [dataSource, columns, loading, setPagesObj, getWaitReviewList, selectedRowKeys, pagesObj, listData]);

    const getTableList = () => {
        const DATA_MAP: Record<string, () => Promise<void>> = {
            '1': getWaitReviewList,
            '2': getReviewedList,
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
