import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import BaseModalButton from '@/components/baseModalButton';
import { useLoading } from '@/hooks';
import { tabsStore, settlementManageStore } from '@/stores';
import { columns } from './data';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const { setTerminateProposalSettle } = settlementManageStore;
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
                value: 1130,
                is_null: -1,
                is_precision: 1,
            },
            tab_status: {
                value: 200,
                is_null: -1,
                is_precision: 1,
            },
        },
    });

    const getSummaryList = async () => {
        try {
            const data_params = JSON.parse(JSON.stringify(requestParams));
            if (data_params?.m_project?.product_name) {
                data_params.m_project.name_cn = {
                    ...data_params.m_project.product_name,
                };
                delete data_params.m_project.product_name;
            } else if (data_params?.m_productline?.productline_name) {
                data_params.m_project.name_cn = {
                    ...data_params.m_productline.productline_name,
                };
                delete data_params.m_productline.productline_name;
            }
            const res = await request.post(apiMap.pauseOrderSettleList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr: ObjType[] = data.result.map((item: ObjType) => {
                    return {
                        id: item.o_proposaltask.id,
                        task_code: (
                            <span
                                className="global-highlight-entry"
                                onClick={() => {
                                    setTerminateProposalSettle({
                                        web_operate_type: 5,
                                        disabled: activeKey === '2',
                                        proposal_id: item.o_proposaltask.id,
                                        isRedo: ['重生产', '重结算'].includes(item.o_proposaltask.exception_type),
                                    });
                                    addTabKeys('terminateProposalSettleDetail');
                                }}
                            >
                                {item.o_proposaltask.task_code}
                            </span>
                        ),
                        storage_codes: item.o_proposaltask.storage_codes,
                        contract_num: item.o_proposaltask.contract_num,
                        sub_project_code: item.o_proposaltask.sub_project_code,
                        name_cn: item.m_contact.name_cn,
                        sale_man: item.m_contract.sale_man,
                        sample_num: item.o_proposaltask.sample_num,
                        product_name: item.m_project.name_cn,
                        productline_name: item.m_productline.name_cn,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_remark: item.pl_operaterecord.operate_remark,
                        operate_time: item.pl_operaterecord.operate_time,
                        sale_dept: item.sale_dept,
                        total_collected_amount: item.m_contract.total_collected_amount,
                        proposed_amount: item.m_contract.proposed_amount,
                        exception_submit_node: item.pl_operaterecordextend?.exception_submit_node?.label,
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const downloadList = async () => {
        try {
            const data_params = JSON.parse(JSON.stringify(requestParams));
            if (data_params.m_project.product_name) {
                data_params.m_project.name_cn = {
                    ...data_params.m_project.product_name,
                };
                delete data_params.m_project.product_name;
            } else if (data_params.m_productline.productline_name) {
                data_params.m_project.name_cn = {
                    ...data_params.m_productline.productline_name,
                };
                delete data_params.m_productline.productline_name;
            }
            const { status, data } = await request.post(apiMap.exportPauseOrderSettleList, {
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

    const tabChange = (key: string) => {
        setActiveKey(key);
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
                    value: 1130,
                    is_null: -1,
                    is_precision: 1,
                },
                tab_status: {
                    value: key === '1' ? 200 : 201,
                    is_null: -1,
                    is_precision: 1,
                },
            },
        });
        setSelectedRowKeys([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
    };

    const onSelectChange = useCallback((selectedRowKeys: any) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const tabItems = [
        {
            key: '1',
            label: '待提交',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getSummaryList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 2500, y: screen.availHeight - 480 }}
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
            label: '已提交',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getSummaryList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 2500, y: screen.availHeight - 480 }}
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
        withLoading(getSummaryList());
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
