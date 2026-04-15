import React, { useCallback, useEffect, useState } from 'react';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { tabsStore, outsourceManageStore } from '@/stores';
import BaseModalButton from '@/components/baseModalButton';
import UpdateButtonModal from './updateButtonModal';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const { setOutsourceDataReturn } = outsourceManageStore;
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
        p_outstatement: {},
    });

    // 待提交列表
    const getReviewList = useCallback(async () => {
        try {
            const data_params = JSON.parse(JSON.stringify(requestParams));
            if (data_params?.m_product?.product_name) {
                data_params.m_product['name_cn'] = data_params.m_product.product_name;
                delete data_params.m_product.product_name;
            }
            const res = await request.post(apiMap.outsourceStatementList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.p_outstatement.id,
                        task_code: item.o_proposaltask.task_code,
                        outsource_code: item.o_proposaltask.outsource_code,
                        storage_codes: item.o_proposaltask.storage_codes,
                        contract_num: item.o_proposaltask.contract_num,
                        sub_project_code: item.o_proposaltask.sub_project_code,
                        customer_name: item.o_proposaltask.customer_name,
                        sale_man: item.m_contract.sale_man,
                        sample_num: item.o_proposaltask.sample_num,
                        name_cn: item.m_outsource.name_cn,
                        outsource_id: item.m_outsource.id,
                        product_name: item.m_product.name_cn,
                        task_level: item.o_proposaltask.task_level,
                        proposal_time: item.o_proposaltask.proposal_time,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_remark: item.pl_operaterecord.operate_remark,
                        operate_time: item.pl_operaterecord.operate_time,
                        outsource_amount: item.o_proposaltask.outsource_amount,
                        statement_status: item.p_outstatement.statement_status,
                        complete_time: item.p_outstatement.complete_time,
                        profit_rate: item.p_outstatement.profit_rate,
                        proposal_amount: item.o_proposaltask.proposal_amount,
                        sale_dept: item.sale_dept,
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
            const data_params = JSON.parse(JSON.stringify(requestParams));
            if (data_params?.m_product?.product_name) {
                data_params.m_product['name_cn'] = data_params.m_product.product_name;
                delete data_params.m_product.product_name;
            }
            const { status, data } = await request.post(apiMap.exportOutsourceStatementList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params,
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

    const onSelectChange = (selectedRowKeys: any, rows: any[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(rows);
    };

    const addHighlightEntrance = (item: ObjType) => {
        return (
            <span
                className="global-highlight-entry"
                onClick={() => {
                    setOutsourceDataReturn({
                        outsourceType: 2,
                        disabled: activeKey !== '1',
                        proposal_id: item.o_proposaltask.id,
                    });
                    addTabKeys('outsourceDataReturnDetail');
                }}
            >
                {item.o_proposaltask.task_code}
            </span>
        );
    };

    const tabItems = [
        {
            key: '1',
            label: '待对账',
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
                    scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    <BaseModalButton
                        buttonType={'cancel'}
                        buttonName={'提交'}
                        buttonIcon={'icon-b_submit'}
                        modalTitleIcon={'icon-generate'}
                        modalTitle={'提交提示'}
                        modalText={'确定要把单据提交到已对账页面吗？'}
                        requestUrl={apiMap.submitOutsourceStatement}
                        is_remark={true}
                        inputField={'remark'}
                        refreshList={getReviewList}
                        selectedKeys={selectedRowKeys}
                        operateText={'提交'}
                        resetKeys={() => setSelectedRowKeys([])}
                    />
                    <UpdateButtonModal
                        selectedKeys={selectedRowKeys}
                        refreshList={getReviewList}
                        selectedRows={selectedRows}
                        resetKeys={() => setSelectedRowKeys([])}
                    />
                    {getPermission('pms_operation_outsourcing_data_return_terminate') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'终止对账'}
                            buttonIcon={'icon-termination'}
                            modalTitleIcon={'icon-termination'}
                            modalTitle={'终止对账'}
                            modalText={'确定要把单据提交到终止对账单页面吗？'}
                            requestUrl={apiMap.finishOutsourceStatement}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getReviewList}
                            selectedKeys={selectedRowKeys}
                            operateText={'终止对账'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '2',
            label: '已对账',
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
                    scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    <BaseModalButton
                        buttonType={'danger'}
                        buttonName={'退回'}
                        buttonIcon={'icon-del_samples'}
                        modalTitleIcon={'icon-r_termination'}
                        modalTitle={'退回提示'}
                        modalText={'确定要把单据退回到待结账页面吗？'}
                        requestUrl={apiMap.backOutsourceStatement}
                        is_remark={true}
                        inputField={'remark'}
                        refreshList={getReviewList}
                        selectedKeys={selectedRowKeys}
                        operateText={'退回'}
                        resetKeys={() => setSelectedRowKeys([])}
                    />
                </Table>
            ),
        },
        {
            key: '3',
            label: '终止终止对账',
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
                    scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    <BaseModalButton
                        buttonType={'danger'}
                        buttonName={'退回'}
                        buttonIcon={'icon-del_samples'}
                        modalTitleIcon={'icon-r_termination'}
                        modalTitle={'退回提示'}
                        modalText={'确定要把单据退回到待结账页面吗？'}
                        requestUrl={apiMap.backOutsourceStatement}
                        is_remark={true}
                        inputField={'remark'}
                        refreshList={getReviewList}
                        selectedKeys={selectedRowKeys}
                        operateText={'退回'}
                        resetKeys={() => setSelectedRowKeys([])}
                    />
                </Table>
            ),
        },
    ];

    useEffect(() => {
        withLoading(getReviewList());
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
