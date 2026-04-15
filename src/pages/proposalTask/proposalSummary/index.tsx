import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import BaseModalButton from '@/components/baseModalButton';
import { useLoading } from '@/hooks';
import { columns } from './data';
import { getPermission } from '@/utils/tools';
import { nanoid } from 'nanoid';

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
        o_proposaltask: {
            data_status: {
                value: 0,
                is_null: -1,
                is_precision: 1,
            },
        },
        pl_operaterecord: {
            operate_time: {
                order_type: 'DESC',
            },
        },
    });

    const getSummaryList = useCallback(async () => {
        try {
            const data_params = JSON.parse(JSON.stringify(requestParams));

            if (data_params?.m_project?.product_name) {
                data_params.m_project.name_cn = {
                    ...data_params.m_project.product_name,
                };
                delete data_params.m_project.product_name;
            }
            if (data_params?.m_productline?.productline_name) {
                data_params.m_productline.name_cn = {
                    ...data_params.m_productline.productline_name,
                };
                delete data_params.m_productline.productline_name;
            }
            const res = await request.post(apiMap.getProposalList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        ...item.o_proposaltask,
                        key: nanoid(),
                        sale_dept: item?.sale_dept,
                        sale_man: item?.m_contract?.sale_man,
                        name_cn: item?.m_contract?.name_cn,
                        product_name: item?.m_project?.name_cn,
                        project_type: item?.o_proposaltask?.project_type,
                        productline_name: item?.m_productline?.name_cn,
                        operate_user_name: item?.pl_operaterecord?.operate_user_name,
                        operate_remark: item?.pl_operaterecord?.operate_remark,
                        operate_time: item?.pl_operaterecord?.operate_time,
                        analysis_type: item?.o_proposalanalysis?.analysis_type,
                        seq_name: item?.o_proposaltask?.seq_name,
                        task_type: item?.o_proposaltask?.task_type,
                        analysis_check_finish_time: item?.o_proposalanalysis?.analysis_check_finish_time,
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
            const data_params = JSON.parse(JSON.stringify(requestParams));
            if (data_params?.m_project?.product_name) {
                data_params.m_project.name_cn = {
                    ...data_params.m_project.product_name,
                };
                delete data_params.m_project.product_name;
            }
            if (data_params?.m_productline?.productline_name) {
                data_params.m_productline.name_cn = {
                    ...data_params.m_productline.productline_name,
                };
                delete data_params.m_productline.productline_name;
            }
            const { status, data } = await request.post(apiMap.excelProposalList, {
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

    const onSelectChange = (selectedRowKeys: any, rows: ObjType[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(rows);
    };

    const tabItems = [
        {
            key: '1',
            label: '开题汇总',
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
                    scroll={{ x: 4000, y: screen.availHeight - 480 }}
                    rowKey={'key'}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_proposal_task_summary_copy') && (
                        <BaseModalButton
                            buttonType={'cancel'}
                            buttonName={'复制到分析代办'}
                            buttonIcon={'icon-statement_submit'}
                            modalTitleIcon={'icon-statement_submit'}
                            modalTitle={'复制操作'}
                            modalText={'确定要把单据复制到分析代办吗？'}
                            requestUrl={apiMap.copyToAnalysis}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getSummaryList}
                            selectedKeys={selectedRows.map((item) => item.id)}
                            operateText={'复制'}
                            resetKeys={() => {
                                setSelectedRowKeys([]);
                                setSelectedRows([]);
                            }}
                        />
                    )}
                </Table>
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
