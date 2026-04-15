import React, { useCallback, useEffect, useState } from 'react';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import BaseModalButton from '@/components/baseModalButton';
import AnalysisResultDelivery from './analysisResultDelivery';
import AllDelivery from './allDelivery';
import { BaseButton } from '@/uiComponents';
import { useLoading } from '@/hooks';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('220');
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [deliveryType, setDeliveryType] = useState<'a' | 'b' | 'c'>('a');
    const [requestParams, setRequestParams] = useState<ObjType>({
        o_proposaltask: {},
    });

    const getDeliveryList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.deliveryList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.o_proposaltask.id,
                        status: item.p_delivery.status,
                        type: item.p_delivery.type,
                        content: item.p_delivery.content,
                        contract_num: item.o_proposaltask.contract_num,
                        customer_name: item.o_proposaltask.customer_name,
                        sale_man: item.m_contract.sale_man,
                        task_code: item.o_proposaltask.task_code,
                        completion_time: item.o_proposaltask.completion_time,
                        proposal_amount: item.o_proposaltask.proposal_amount,
                        rec_amt: item.o_proposaltask.rec_amt,
                        analysis_type: item.o_proposalanalysis.analysis_type,
                        is_cloud: item.o_proposalanalysis.is_cloud,
                        settlement_code: item.p_settlement.settlement_code,
                        storage_codes: item.o_proposaltask.storage_codes,
                        name_cn: item.m_productline.name_cn,
                        insert_time: item.p_delivery.insert_time,
                        analysis_credit_amount: item.m_contract.analysis_credit_amount,
                        data_free_credit_amount: item.m_contract.data_free_credit_amount,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_time: item.pl_operaterecord.operate_time,
                        delivery_type: item?.delivery_type?.label,
                        deliverable: item?.deliverable?.label,
                        sale_area: item?.sale_area,
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [activeKey, pagesObj, requestParams]);

    const downloadList = async () => {
        try {
            const { status, data } = await request.post(apiMap.exportDeliveryList + activeKey, {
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
        setRequestParams({});
        setSelectedRowKeys([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
    }, []);

    const onSelectChange = useCallback((selectedRowKeys: any, selectedRows: any) => {
        setSelectedRowKeys(selectedRowKeys);
        if (selectedRows.length === 1) {
            const { analysis_type, is_cloud } = selectedRows[0];
            if (is_cloud === 1) {
                setDeliveryType('a');
            }
            if (analysis_type === '全套项目') {
                setDeliveryType('b');
            }
            if (analysis_type === '只建库测序') {
                setDeliveryType('c');
            }
        }
    }, []);

    const tabItems = [
        {
            key: '220',
            label: '结题列表',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('1')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getDeliveryList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_delivery_audit_export') && (
                        <BaseButton
                            type="cancel"
                            style={{ marginRight: '20px' }}
                            onClick={downloadList}
                            icon={'icon-derive'}
                        >
                            导出
                        </BaseButton>
                    )}
                    {getPermission('pms_operation_delivery_audit_compReport') && (
                        <BaseButton type="cancel">结题报告</BaseButton>
                    )}
                </Table>
            ),
        },
        {
            key: '221',
            label: '报告交付',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getDeliveryList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_delivery_audit_analysisRes') && (
                        <AnalysisResultDelivery
                            selectedKeys={selectedRowKeys}
                            resetKeys={() => setSelectedRowKeys([])}
                            refreshList={getDeliveryList}
                        />
                    )}

                    {getPermission('pms_operation_delivery_audit_fullResult') && (
                        <AllDelivery
                            type={deliveryType}
                            selectedKeys={selectedRowKeys}
                            resetKeys={() => setSelectedRowKeys([])}
                            refreshList={getDeliveryList}
                        />
                    )}

                    {getPermission('pms_operation_delivery_audit_delay') && (
                        <BaseModalButton
                            buttonType={'warning'}
                            buttonName={'暂缓交付'}
                            buttonIcon={'icon-postpone_delivery'}
                            modalTitleIcon={'icon-statement_submit'}
                            modalTitle={'暂缓交付'}
                            modalText={'确定要暂缓交付吗？'}
                            requestUrl={apiMap.deferDelivery}
                            is_remark={true}
                            refreshList={getDeliveryList}
                            selectedKeys={selectedRowKeys}
                            operateText={'暂缓'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '222',
            label: '分析结果交付',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getDeliveryList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_delivery_audit_fullResult') && (
                        <AllDelivery
                            type={'c'}
                            selectedKeys={selectedRowKeys}
                            resetKeys={() => setSelectedRowKeys([])}
                            refreshList={getDeliveryList}
                        />
                    )}

                    {getPermission('pms_operation_delivery_audit_delay') && (
                        <BaseModalButton
                            buttonType={'warning'}
                            buttonName={'暂缓交付'}
                            buttonIcon={'icon-postpone_delivery'}
                            modalTitleIcon={'icon-statement_submit'}
                            modalTitle={'暂缓交付'}
                            modalText={'确定要暂缓交付吗？'}
                            requestUrl={apiMap.deferDelivery}
                            is_remark={true}
                            refreshList={getDeliveryList}
                            selectedKeys={selectedRowKeys}
                            operateText={'暂缓'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '223',
            label: '全部交付',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getDeliveryList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                />
            ),
        },
        {
            key: '224',
            label: '暂缓交付',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getDeliveryList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_delivery_audit_back') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'退回'}
                            buttonIcon={'icon-back3'}
                            modalTitleIcon={'icon-statement_submit'}
                            modalTitle={'退回操作'}
                            modalText={'确定要退回吗？'}
                            requestUrl={apiMap.deliveryBack}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getDeliveryList}
                            selectedKeys={selectedRowKeys}
                            operateText={'复制'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
    ];

    useEffect(() => {
        withLoading(getDeliveryList());
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
