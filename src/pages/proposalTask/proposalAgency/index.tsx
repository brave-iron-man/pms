import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import BaseModalButton from '@/components/baseModalButton';
import SendButton from './sendButton';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const Index = () => {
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
        o_proposaltask: {
            data_status: {
                value: 0,
                is_null: -1,
                is_precision: 1,
            },
        },
        pl_operaterecord: {
            operate_type: {
                value: 1103,
                is_null: -1,
                is_precision: 1,
            },
            tab_status: {
                value: 110,
                is_null: -1,
                is_precision: 1,
            },
            operate_time: {
                order_type: 'DESC',
            },
        },
    });

    const requestData = useMemo(() => {
        const values = JSON.parse(JSON.stringify(requestParams));
        if (values?.m_productline?.productline_name) {
            values.m_productline['name_cn'] = values.m_productline.productline_name;
            delete values.m_productline.productline_name;
        }
        if (values?.m_project?.product_name) {
            values.m_project['name_cn'] = values.m_project.product_name;
            delete values.m_project.product_name;
        }
        return values;
    }, [requestParams]);

    const getSubmitList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getProposalList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestData,
            });
            const { status, data } = res;
            console.log(data);
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        ...item.o_proposaltask,
                        analysis_type: item?.m_product_relation?.analysis_type,
                        sale_man: item.m_contract.sale_man,
                        name_cn: item.m_contract.name_cn,
                        product_name: item.m_project.name_cn,
                        pms_proj_type_dict: item?.pms_proj_type_dict?.label,
                        productline_name: item.m_productline.name_cn,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_remark: item.pl_operaterecord.operate_remark,
                        operate_time: item.pl_operaterecord.operate_time,
                        sale_dept: item.sale_dept,
                        seq_name: item.o_proposaltask.seq_name,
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
            const { status, data } = await request.post(apiMap.excelProposalList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestData,
            });
            if (status.value === 200) {
                window.open(data.url, '_self');
            }
        } catch (err) {
            console.log(err);
        }
    };

    const tabChange = useCallback((key: string) => {
        const TABVALUE_MAP: Record<string, number> = {
            '1': 110,
            '2': 111,
            '3': 112,
        };
        setActiveKey(key);
        setRequestParams({});
        setSelectedRowKeys([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
        setRequestParams({
            o_proposaltask: {
                data_status: {
                    value: 0,
                    is_null: -1,
                    is_precision: 1,
                },
            },
            pl_operaterecord: {
                operate_type: {
                    value: 1103,
                    is_null: -1,
                    is_precision: 1,
                },
                tab_status: {
                    value: TABVALUE_MAP[key],
                    is_null: -1,
                    is_precision: 1,
                },
                operate_time: {
                    order_type: 'DESC',
                },
            },
        });
    }, []);

    const onSelectChange = useCallback((selectedRowKeys: any) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const tabItems = useMemo(() => {
        return [
            {
                key: '1',
                label: '待提交',
                children: (
                    <Table
                        style={{ marginTop: '20px' }}
                        columns={columns('1', getSubmitList)}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getSubmitList}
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
                        {getPermission('pms_operation_proposal_task_todo_terminate') && (
                            <BaseModalButton
                                buttonType={'danger'}
                                buttonName={'终止并结算'}
                                buttonIcon={'icon-termination'}
                                modalTitleIcon={'icon-r_termination'}
                                modalTitle={'终止并结算'}
                                modalText={'确定对单据进行终止并结算吗？'}
                                requestUrl={apiMap.finishProposalTask}
                                is_remark={true}
                                inputField={'remark'}
                                refreshList={getSubmitList}
                                selectedKeys={selectedRowKeys}
                                operateText={'终止并结算'}
                                resetKeys={() => setSelectedRowKeys([])}
                            />
                        )}
                        {getPermission('pms_operation_proposal_task_todo_delete') && (
                            <BaseModalButton
                                buttonType={'danger'}
                                buttonName={'删除'}
                                buttonIcon={'icon-del1'}
                                modalTitleIcon={'icon-del1'}
                                modalTitle={'删除操作'}
                                modalText={'确定要删除此单据吗？'}
                                requestUrl={apiMap.delProposalTask}
                                is_remark={true}
                                inputField={'remark'}
                                refreshList={getSubmitList}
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
                        style={{ marginTop: '20px' }}
                        columns={columns('2')}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getSubmitList}
                        onDownload={downloadList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                        scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    >
                        {getPermission('pms_operation_proposal_task_todo_send') && (
                            <SendButton selectedRowKeys={selectedRowKeys} list={getSubmitList} />
                        )}
                    </Table>
                ),
            },
            {
                key: '3',
                label: '已终止',
                children: (
                    <Table
                        style={{ marginTop: '20px' }}
                        columns={columns('2')}
                        loading={loading}
                        listData={listData}
                        pageSize={pagesObj}
                        onRefresh={getSubmitList}
                        onDownload={downloadList}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        paginationPosition={'bottom'}
                        dataSource={dataSource}
                        rowSelection={{
                            selectedRowKeys: selectedRowKeys,
                            onChange: onSelectChange,
                        }}
                        setPagesObj={setPagesObj}
                        scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    />
                ),
            },
        ];
    }, [dataSource, columns, loading, setPagesObj, getSubmitList, selectedRowKeys, pagesObj, listData]);

    const getTableList = () => {
        withLoading(getSubmitList());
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
