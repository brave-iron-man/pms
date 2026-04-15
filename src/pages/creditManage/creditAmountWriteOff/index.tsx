import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import BaseModalButton from '@/components/baseModalButton';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

interface Props {
    module?: string;
}

const Index = ({ module = 'business' }: Props) => {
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
        p_credittask: {
            is_verify: {
                values: [0, 1],
                is_null: -1,
                is_precision: 1,
            },
        },
    });

    // 待核销列表
    const getWaitWriteOffList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getVerifyCreditTaskList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                setListData(data);
                const dataArr: ObjType[] = data.result.map((item: ObjType) => {
                    return {
                        id: item.p_credittask.id,
                        flow_no: item.p_credittask.flow_no,
                        apply_user: item.p_credittask.apply_user,
                        credit_type: item.p_credittask.credit_type,
                        is_overdue: item.p_credittask.is_overdue,
                        overdue_days: item.p_credittask.overdue_days,
                        credit_days: item.p_credittask.credit_days,
                        operate_time: item.pl_operaterecord.operate_time,
                        verif_date: item.p_credittask.operate_time,
                        apply_credit_amount: item.p_credittask.apply_credit_amount,
                        debt_credit_amount: item.p_credittask.debt_credit_amount,
                        released_credit_amount: item.p_credittask.released_credit_amount,
                        avail_credit_amount: item.p_credittask.avail_credit_amount,
                        verified_credit_amount: item.p_credittask.verified_credit_amount,
                        unverified_credit_amount: item.p_credittask.unverified_credit_amount,
                        storage_code: item.p_creditcontract.storage_code,
                        task_code: item.p_creditcontract.task_code,
                        contract_code: item.p_creditcontract.contract_code,
                        part_a_company: item.p_creditcontract.part_a_company,
                        group_name: item.p_creditcontract.group_name,
                        contact_name: item.p_creditcontract.contact_name,
                    };
                });
                setDataSource(dataArr);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams]);

    // 已核销列表
    const getWriteOffList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getVerifyCreditTaskList, {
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
                        apply_user: item.p_credittask.apply_user,
                        credit_type: item.p_credittask.credit_type,
                        verif_date: item.p_credittask.operate_time,
                        operate_time: item.pl_operaterecord.operate_time,
                        debt_credit_amount: item.p_credittask.debt_credit_amount,
                        overdue_days: item.p_credittask.overdue_days,
                        credit_days: item.p_credittask.credit_days,
                        verified_credit_amount: item.p_credittask.verified_credit_amount,
                        unverified_credit_amount: item.p_credittask.unverified_credit_amount,
                        storage_code: item.p_creditcontract.storage_code,
                        task_code: item.p_creditcontract.task_code,
                        contract_code: item.p_creditcontract.contract_code,
                        part_a_company: item.p_creditcontract.part_a_company,
                        group_name: item.p_creditcontract.group_name,
                        contact_name: item.p_creditcontract.contact_name,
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

        const PARAM_MAP: Record<string, ObjType> = {
            '1': {
                p_credittask: {
                    is_verify: {
                        values: [0, 1],
                        is_null: -1,
                        is_precision: 1,
                    },
                },
            },
            '2': {
                p_credittask: {
                    is_verify: {
                        value: 2,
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

    const tabItems = useMemo(() => {
        return [
            {
                key: '1',
                label: '待核销信用金额',
                children: (
                    <Table
                        style={{ marginTop: '20px' }}
                        columns={columns('1')}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getWaitWriteOffList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        scroll={{ x: 3110, y: screen.availHeight - 480 }}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                    >
                        {getPermission(
                            module === 'business'
                                ? 'pms_business_credit_verification_remind'
                                : 'pms_sale_credit_verification_remind',
                        ) && (
                            <BaseModalButton
                                buttonType={'cancel'}
                                buttonName={'催核销'}
                                buttonIcon={'icon-statement_submit'}
                                modalTitleIcon={'icon-statement_submit'}
                                modalTitle={'提交操作'}
                                modalText={'确定要把单据提交到下一个页面吗？'}
                                requestUrl={apiMap.submitStatement}
                                is_remark={true}
                                inputField={'remark'}
                                refreshList={getWriteOffList}
                                selectedKeys={selectedRowKeys}
                                operateText={'提交'}
                                resetKeys={() => setSelectedRowKeys([])}
                            />
                        )}
                    </Table>
                ),
            },
            {
                key: '2',
                label: '已核销信用金额',
                children: (
                    <Table
                        style={{ marginTop: '20px' }}
                        columns={columns('2')}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getWriteOffList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                        scroll={{ x: 2170, y: screen.availHeight - 480 }}
                    ></Table>
                ),
            },
        ];
    }, [dataSource, columns, loading, setPagesObj, getWaitWriteOffList, selectedRowKeys, pagesObj, listData]);

    const getTableList = () => {
        const DATA_MAP: Record<string, () => Promise<void>> = {
            '1': getWaitWriteOffList,
            '2': getWriteOffList,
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
