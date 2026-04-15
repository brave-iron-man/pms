import React, { useCallback, useEffect, useState } from 'react';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import BaseModalButton from '@/components/baseModalButton';
import ReceiveButtonModal from './receiveButtonModal';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const Index = () => {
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
        o_ordertask: {
            data_status: {
                value: 0,
                is_null: -1,
                is_precision: 1,
            },
            is_outsource: {
                value: -1,
                is_null: -1,
                is_precision: 1,
            },
        },
    });

    // 待提交列表
    const getOrderList = useCallback(async () => {
        const data_params = JSON.parse(JSON.stringify(requestParams));
        if (data_params?.m_product?.product_name) {
            data_params.m_product.name_cn = {
                ...data_params.m_product.product_name,
            };
            delete data_params.m_product.product_name;
        } else if (data_params?.m_productline?.productline_name) {
            data_params.m_productline.name_cn = {
                ...data_params.m_productline.productline_name,
            };
            delete data_params.m_productline.productline_name;
        }
        try {
            const res = await request.post(apiMap.getOrderList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.o_ordertask.id,
                        storage_code: item.o_ordertask.storage_code,
                        is_receive: item.o_ordertask.is_receive,
                        receive_type: item.o_ordertask.receive_type,
                        receive_username: item.o_ordertask.receive_username,
                        proposal_status: item.o_ordertask.proposal_status,
                        contract_code: item.m_contract.contract_code,
                        name_cn: item.m_contract.name_cn,
                        project_code: item.m_project.project_code,
                        customer_name: item.l_sampleorder.customer_name,
                        sale_name: item.l_sampleorder.sale_name,
                        total_num: item.l_sampleorder.total_num,
                        sample_num: item.o_ordertask.sample_num,
                        result: item.o_ordertask.result,
                        insert_time: item.o_ordertask.insert_time,
                        is_topspeed: item.l_sampleorder.is_topspeed,
                        product_name: item.m_product.name_cn,
                        productline_name: item.m_productline.name_cn,
                        order_type: item.l_sampleorder.order_type,
                        task_platform: item.o_ordertask.task_platform,
                        seq_name: item.o_ordertask.seq_name,
                        analysis_type: item.m_product_relation.analysis_type,
                        update_username: item.o_ordertask.update_username,
                        remark: item.o_ordertask.remark,
                        update_time: item.o_ordertask.update_time,
                        sale_area: item.l_sampleorder.sale_area,
                        pms_proj_type_dict: item?.pms_proj_type_dict.label,
                        refer_receive_username: item?.o_ordertask.refer_receive_username,
                        order_id: item.l_sampleorder?.id,
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams, activeKey]);

    const tabChange = useCallback((key: string) => {
        setActiveKey(key);
        setRequestParams({});
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
    }, []);

    const onSelectChange = (selectedRowKeys: any[], rows: ObjType[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(rows);
    };

    const downloadList = async () => {
        const data_params = JSON.parse(JSON.stringify(requestParams));
        if (data_params?.m_product?.product_name) {
            data_params.m_product.name_cn = {
                ...data_params.m_product.product_name,
            };
            delete data_params.m_product.product_name;
        } else if (data_params?.m_productline?.productline_name) {
            data_params.m_productline.name_cn = {
                ...data_params.m_productline.productline_name,
            };
            delete data_params.m_productline.productline_name;
        }
        try {
            const { status, data } = await request.post(apiMap.excelOrderList, {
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

    const tabItems = [
        {
            key: '1',
            label: '项目订单',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getOrderList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 3000, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_proposal_task_order_copy') && (
                        <BaseModalButton
                            buttonType={'cancel'}
                            buttonName={'复制订单'}
                            buttonIcon={'icon-order_form1'}
                            modalTitleIcon={'icon-b_order_form'}
                            modalTitle={'复制操作'}
                            modalText={`列表会新增一条${selectedRows[0]?.storage_code}-01 的数据，确定要复制订单吗？`}
                            requestUrl={apiMap.copyOrderTask}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getOrderList}
                            selectedKeys={selectedRowKeys}
                            mode={'single'}
                            operateText={'复制'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission('pms_operation_proposal_task_order_receive') && (
                        <ReceiveButtonModal
                            ids={selectedRowKeys}
                            refreshList={getOrderList}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}

                    {getPermission('pms_operation_proposal_task_order_delete') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'删除'}
                            buttonIcon={'icon-del1'}
                            modalTitleIcon={'icon-del1'}
                            modalTitle={'删除操作'}
                            modalText={'确定要删除此单据吗？'}
                            requestUrl={apiMap.delOrderTask}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getOrderList}
                            selectedKeys={selectedRowKeys}
                            operateText={'删除'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
    ];

    useEffect(() => {
        withLoading(getOrderList());
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
