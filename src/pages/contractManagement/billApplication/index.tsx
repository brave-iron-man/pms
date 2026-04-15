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
    const { setBillApplicationDetail } = contractManageStore;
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
        m_contract: {},
    });

    // 待申请列表
    const getWaitApplyList = useCallback(async () => {
        let data_params = JSON.parse(JSON.stringify(requestParams));
        if (data_params?.m_group?.group_name) {
            data_params.m_group.name_cn = {
                ...data_params.m_group.group_name,
            };
            delete data_params.m_group.group_name;
        } else if (data_params?.m_customer?.customer_name) {
            data_params.m_customer.name_cn = {
                ...data_params.m_customer.customer_name,
            };
            delete data_params.m_customer.customer_name;
        }

        try {
            const res = await request.post(apiMap.getContractInfoList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params,
            });
            const { status, data } = res;
            if (status.value === 200) {
                setListData(data);
                const dataArr: ObjType[] = data.result.map((item: ObjType) => {
                    return {
                        id: item.m_contract.id,
                        name_cn: item.m_contact.name_cn,
                        group_name: item.m_group.name_cn,
                        customer_name: item.m_customer.name_cn,
                        group_director: item.m_group.group_director,
                        contract_code: item.m_contract.contract_code,
                        contract_name: item.m_contract.name_cn,
                        effective_date: item.m_contract.effective_date,
                        sale_man: item.m_contract.sale_man,
                        part_b_company: item.m_contract.part_b_company,
                        sign_username: item.m_contract.sign_username,
                        total_amount: item.m_contract.total_amount,
                        invoiced_amount: item.m_contract.invoiced_amount,
                        collected_amount: item.m_contract.collected_amount,
                        transfer_out_amount: item.m_contract.transfer_out_amount,
                        transfer_in_amount: item.m_contract.transfer_in_amount,
                        total_collected_amount: item.m_contract.total_collected_amount,
                        proposed_amount: item.m_contract.proposed_amount,
                        completed_amount: item.m_contract.completed_amount,
                        invoice_rec_amount: item.m_contract.invoice_rec_amount,
                        pre_rec_amount: item.m_contract.pre_rec_amount,
                        increment_amount: item.m_contract.increment_amount,
                        incremented_amount: item.m_contract.incremented_amount,
                        proposal_rec_amount: item.m_contract.proposal_rec_amount,
                        completed_rec_amount: item.m_contract.completed_rec_amount,
                        open_rec_amount: item.m_contract.open_rec_amount,
                        open_increment_amount: item.m_contract.open_increment_amount,
                        mobile: item.m_contact.mobile,
                        email: item.m_contact.email,
                    };
                });
                setDataSource(dataArr);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams]);

    // 待提交列表
    const getWaitSubmitList = useCallback(async () => {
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

    const tabChange = useCallback((key: string) => {
        setActiveKey(key);
        setRequestParams({});
        setSelectedRowKeys([]);
        setPagesObj({
            page: 1,
            size: 100,
        });

        const submitStatus = {
            // p_statement: {
            //     process_state: {
            //         values: key === '2' ? [0] : [1],
            //         is_null: -1,
            //         is_precision: 1,
            //     },
            // },
            pl_operaterecord: {
                tab_status: {
                    value: key === '2' ? -1 : 0,
                    is_null: -1,
                    is_precision: 1,
                },
                operate_type: {
                    value: 1010,
                    is_null: -1,
                    is_precision: 1,
                },
            },
        };

        const PARAM_MAP: Record<string, ObjType> = {
            '1': {
                m_contract: {},
            },
            '2': submitStatus,
            '3': submitStatus,
            '4': {
                p_statereportrecord: {},
            },
        };

        if (PARAM_MAP[key]) setRequestParams(PARAM_MAP[key]);
    }, []);

    const onSelectChange = (selectedRowKeys: any, rows: any[]) => {
        setSelectedRows(rows);
        setSelectedRowKeys(selectedRowKeys);
    };

    const createBillApply = useCallback(() => {
        if (selectedRowKeys.length < 1) {
            message.warning('请选择要生成对账单的申请单');
            return;
        }
        setBillApplicationDetail({
            ids: selectedRowKeys,
            type: 'create',
            listData: selectedRows,
            list: getWaitApplyList,
        });
        setTimeout(() => {
            addTabKeys('billApplicationDetail');
        });
    }, [selectedRowKeys]);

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

    const exportForExcel = async () => {
        try {
            if (selectedRowKeys.length < 1) {
                message.warning('请选择要导出的数据');
                return;
            }
            const res = await request.post(apiMap.exportForExcel, {
                ids: selectedRowKeys,
                datas: {
                    node: '对账单申请',
                    subNode: activeKey === '3' ? '已提交' : '已发送',
                },
            });
            const { status, data, msg } = res;
            if (status.value === 200) {
                message.success('导出成功');
                window.open(data.url, '_self');
            } else {
                message.error(`导出失败:${msg}`);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const tabItems = [
        {
            key: '1',
            label: '待申请',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('1')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getWaitApplyList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 4430, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_business_contract_apply_generate') && (
                        <BaseButton type="cancel" onClick={createBillApply} icon="icon-statement_add">
                            生成对账单
                        </BaseButton>
                    )}
                </Table>
            ),
        },
        {
            key: '2',
            label: '待提交',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2', getWaitSubmitList)}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getWaitSubmitList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                    scroll={{ x: 3070, y: screen.availHeight - 480 }}
                >
                    {getPermission('pms_business_contract_apply_submit') && (
                        <BaseModalButton
                            buttonType={'cancel'}
                            buttonName={'提交'}
                            buttonIcon={'icon-statement_submit'}
                            modalTitleIcon={'icon-statement_submit'}
                            modalTitle={'提交操作'}
                            modalText={'确定要把单据提交到下一个页面吗？'}
                            requestUrl={apiMap.submitStatement}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getWaitSubmitList}
                            selectedKeys={selectedRowKeys}
                            operateText={'提交'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                    {getPermission('pms_business_contract_apply_delete') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'删除'}
                            buttonIcon={'icon-statement_del'}
                            modalTitleIcon={'icon-red_statement_del'}
                            modalTitle={'删除操作'}
                            modalText={'确定要删除此单据吗？'}
                            requestUrl={apiMap.delStatement}
                            refreshList={getWaitSubmitList}
                            is_remark={true}
                            inputField={'remark'}
                            selectedKeys={selectedRowKeys}
                            operateText={'删除'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '3',
            label: '已提交',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('3', getWaitSubmitList)}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    onRefresh={getWaitSubmitList}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                    scroll={{ x: 3250, y: screen.availHeight - 480 }}
                >
                    {getPermission('pms_business_contract_apply_withdraw') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'撤回'}
                            buttonIcon={'icon-statement_recall'}
                            modalTitleIcon={'icon-red_statement_recall'}
                            modalTitle={'撤回操作'}
                            modalText={'确定要把已提交的单据撤回吗？'}
                            requestUrl={apiMap.retract}
                            is_remark={true}
                            selectedKeys={selectedRowKeys}
                            otherParams={{ node: 'apply' }}
                            refreshList={getWaitSubmitList}
                            inputField={'remark'}
                            operateText={'撤回'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                    {getPermission('pms_business_contract_apply_send') && (
                        <SendBill
                            text="发送对账单"
                            okText="发送对账单操作"
                            selectedRowKeys={selectedRowKeys}
                            biz_src="contract_statement"
                            buttonStyle={{ marginRight: 10 }}
                        />
                    )}
                    {getPermission('pms_business_contract_apply_preview') && (
                        <BaseButton
                            type="cancel"
                            icon="icon-statement_refer"
                            style={{ marginRight: '10px' }}
                            onClick={billPreviewChange}
                        >
                            预览对账单
                        </BaseButton>
                    )}
                    {getPermission('pms_business_contract_apply_export') && (
                        <BaseButton
                            type="cancel"
                            icon="icon-statement_export"
                            onClick={exportForExcel}
                            style={{ marginRight: '10px' }}
                        >
                            导出对账单
                        </BaseButton>
                    )}
                </Table>
            ),
        },
        {
            key: '4',
            label: '已发送',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('4')}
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
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                    scroll={{ x: 3130, y: screen.availHeight - 480 }}
                >
                    {getPermission('pms_business_contract_apply_export') && (
                        <BaseButton
                            type="cancel"
                            icon="icon-statement_export"
                            onClick={exportForExcel}
                            style={{ marginRight: '10px' }}
                        >
                            导出对账单
                        </BaseButton>
                    )}
                </Table>
            ),
        },
    ];

    const getTableList = () => {
        const DATA_MAP: Record<string, () => Promise<void>> = {
            '1': getWaitApplyList,
            '2': getWaitSubmitList,
            '3': getWaitSubmitList,
            '4': getSendList,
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
