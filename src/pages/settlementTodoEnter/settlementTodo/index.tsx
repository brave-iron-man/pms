import React, { Fragment, useCallback, useEffect, useState } from 'react';
import { message, Dropdown, Popover } from 'antd';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import BaseModalButton from '@/components/baseModalButton';
import { columns } from './data';
import { tabsStore, settlementManageStore } from '@/stores';
import { getPermission } from '@/utils/tools';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const { setSettlementTodo, setSettlementChangeApply, setSettlementTodoProposal } = settlementManageStore;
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
            operate_type: {
                value: 1131,
                is_null: -1,
                is_precision: 1,
            },
            tab_status: {
                value: 205,
                is_null: -1,
                is_precision: 1,
            },
            data_status: {
                value: 0,
                is_null: -1,
                is_precision: 1,
            },
            operate_time: {
                order_type: 'DESC',
            },
        },
    });

    const getProposalCodes = (proposalCodes: string, proposalIds: string) => {
        const codes = proposalCodes?.split(';') || [];
        const ids = proposalIds?.split(';') || [];

        const arr = codes.map((item, i) => (
            <div style={{ color: '#1677ff' }}>
                <a
                    key={item}
                    onClick={(e) => {
                        e.preventDefault();
                        setSettlementTodoProposal({
                            disabled: true,
                            proposal_id: ids[i],
                        });
                        addTabKeys('settlementTodoProposalDetail');
                    }}
                >
                    {item}
                </a>
                {codes.length - 1 === i ? '' : ';'}
            </div>
        ));
        return (
            <Popover content={<Fragment>{arr}</Fragment>}>
                <a
                    style={{
                        display: 'inline-block',
                        width: '100%',
                        lineHeight: 1,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                    }}
                >
                    {proposalCodes?.replace(/;/g, '; ')}
                </a>
            </Popover>
        );
    };
    // 待结算列表
    const getWaitSettleList = useCallback(async () => {
        try {
            const data_params = JSON.parse(JSON.stringify(requestParams));
            if (data_params?.m_product?.product_name) {
                data_params.m_product.name_cn = {
                    ...data_params.m_product.product_name,
                };
                delete data_params.m_product.product_name;
            }
            if (data_params?.m_productline?.productline_name) {
                data_params.m_productline.name_cn = {
                    ...data_params.m_productline.productline_name,
                };
                delete data_params.m_productline.productline_name;
            }

            const res = await request.post(apiMap.waitSettleList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.o_proposaltask.id,
                        task_code: getProposalCodes(item.o_proposaltask.task_code, item.o_proposaltask.id),
                        sample_num: item.o_proposaltask.sample_num,
                        total_collected_amount: item.m_contract.total_collected_amount,
                        invoiced_amount: item.m_contract.invoiced_amount,
                        storage_codes: item.o_proposaltask.storage_codes,
                        contract_num: item.o_proposaltask.contract_num,
                        sub_project_code: item.o_proposaltask.sub_project_code,
                        name_cn: item.m_contact.name_cn,
                        sale_man: item.m_contract.sale_man,
                        product_name: item.m_product.name_cn,
                        productline_name: item.m_productline.name_cn,
                        project_completion_status: item.o_proposaltask.project_completion_status,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_remark: item.pl_operaterecord.operate_remark,
                        operate_time: item.pl_operaterecord.operate_time,
                        total_proposal_amount: item.o_proposaltask.total_proposal_amount,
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

    // 预结算列表
    const getPreSettleList = useCallback(async () => {
        try {
            const data_params = JSON.parse(JSON.stringify(requestParams));
            if (data_params?.m_product?.product_name) {
                data_params.m_product.name_cn = {
                    ...data_params.m_product.product_name,
                };
                delete data_params.m_product.product_name;
            }
            if (data_params?.m_productline?.productline_name) {
                data_params.m_productline.name_cn = {
                    ...data_params.m_productline.productline_name,
                };
                delete data_params.m_productline.productline_name;
            }
            const res = await request.post(apiMap.getSettlementList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.p_settlement.id,
                        settlement_code: addHighlightEntrance(item),
                        status: item.p_settlement.status,
                        task_code: getProposalCodes(item.o_proposaltask.task_code, item.o_proposaltask.id),
                        settle_num: item.p_settlement.settle_num,
                        settle_amount: item.p_settlement.settle_amount,
                        storage_codes: item.o_proposaltask.storage_codes,
                        contract_code: item.m_contract.contract_code,
                        total_collected_amount: item.m_contract.total_collected_amount,
                        invoiced_amount: item.m_contract.invoiced_amount,
                        sub_project_code: item.p_settlement.sub_project_code,
                        name_cn: item.m_contact.name_cn,
                        sale_man: item.m_contract.sale_man,
                        product_name: item.m_product.name_cn,
                        productline_name: item.m_productline.name_cn,
                        project_completion_status: item.o_proposaltask.project_completion_status,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_remark: item.pl_operaterecord.operate_remark,
                        operate_time: item.pl_operaterecord.operate_time,
                        change_type: item.o_proposaltask.change_type?.value,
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
                data_params.m_product.name_cn = {
                    ...data_params.m_product.product_name,
                };
                delete data_params.m_product.product_name;
            }
            if (data_params?.m_productline?.productline_name) {
                data_params.m_productline.name_cn = {
                    ...data_params.m_productline.productline_name,
                };
                delete data_params.m_productline.productline_name;
            }

            const URL_MAP: ObjType = {
                '1': apiMap.exportWaitSettleList,
                '2': apiMap.excelSettlementList,
                '3': apiMap.excelSettlementList,
            };
            const { status, data } = await request.post(URL_MAP[activeKey], {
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

    // 变更申请
    const applyChange = (change_type: number) => {
        if (!selectedRowKeys.length) {
            message.warning('请至少选择一条数据！');
            return;
        } else if (selectedRowKeys.length > 1) {
            message.warning('只能对单条数据进行操作，请重新选择！');
            return;
        }
        if (selectedRows[0].status?.value === 1) {
            message.warning('该结算单为变更中，请勿重复操作！');
            return;
        }
        setSettlementChangeApply({
            id: selectedRowKeys[0],
            change_type,
            disabled: false,
            list: getPreSettleList,
        });
        addTabKeys('settlementChangeApplyDetail');
    };

    useEffect(() => {
        const LISTMAP: ObjType = {
            '1': getWaitSettleList,
            '2': getPreSettleList,
            '3': getPreSettleList,
        };
        withLoading(LISTMAP[activeKey]());
    }, [activeKey, pagesObj, requestParams]);

    const tabChange = useCallback((key: string) => {
        const PARAMS_MAP: ObjType = {
            '1': {
                o_proposaltask: {
                    data_status: {
                        value: 0,
                        is_null: -1,
                        is_precision: 1,
                    },
                },
                pl_operaterecord: {
                    operate_type: {
                        value: 1131,
                        is_null: -1,
                        is_precision: 1,
                    },
                    tab_status: {
                        value: 205,
                        is_null: -1,
                        is_precision: 1,
                    },
                    data_status: {
                        value: 0,
                        is_null: -1,
                        is_precision: 1,
                    },
                },
            },
            '2': {
                p_settlement: {
                    data_status: {
                        value: 0,
                        is_null: -1,
                        is_precision: 1,
                    },
                },
                pl_operaterecord: {
                    operate_type: {
                        value: 1131,
                        is_null: -1,
                        is_precision: 1,
                    },
                    tab_status: {
                        value: 206,
                        is_null: -1,
                        is_precision: 1,
                    },
                },
            },
            '3': {
                p_settlement: {
                    data_status: {
                        value: 0,
                        is_null: -1,
                        is_precision: 1,
                    },
                },
                pl_operaterecord: {
                    operate_type: {
                        value: 1131,
                        is_null: -1,
                        is_precision: 1,
                    },
                    tab_status: {
                        value: 207,
                        is_null: -1,
                        is_precision: 1,
                    },
                },
            },
        };
        setActiveKey(key);
        setSelectedRowKeys([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
        setRequestParams(PARAMS_MAP[key]);
    }, []);

    const onSelectChange = useCallback((selectedRowKeys: any, selectedRows: ObjType[]) => {
        setSelectedRows(selectedRows);
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const addHighlightEntrance = (item: ObjType) => {
        return activeKey === '3' ? (
            <span
                className="global-highlight-entry"
                onClick={() => {
                    setSettlementChangeApply({
                        id: item.p_settlement.id,
                        disabled: true,
                        change_type: item.o_proposaltask.change_type?.value,
                        list: getPreSettleList,
                    });
                    addTabKeys('settlementChangeApplyDetail');
                }}
            >
                {item.p_settlement.settlement_code}
            </span>
        ) : (
            item.p_settlement.settlement_code
        );
    };
    // 生成结算单
    const generateSettlementChange = () => {
        if (!selectedRowKeys.length) {
            message.warning('请至少选择一条数据！');
            return;
        }
        setSettlementTodo({
            ids: selectedRowKeys,
            disabled: false,
            list: getWaitSettleList,
        });
        addTabKeys('settlementTodoDetail');
    };

    const tabItems = [
        {
            key: '1',
            label: '待结算',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('1')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getWaitSettleList}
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
                    {getPermission('pms_operation_settlement_todo_generate') && (
                        <BaseButton type="cancel" icon={'icon-generate'} onClick={generateSettlementChange}>
                            生成结算单
                        </BaseButton>
                    )}
                </Table>
            ),
        },
        {
            key: '2',
            label: '预结算',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getPreSettleList}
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
                    {getPermission('pms_operation_settlement_todo_change') && (
                        <Dropdown
                            menu={{
                                items: [
                                    {
                                        key: '1',
                                        label: <span onClick={() => applyChange(1)}>金额变更（运营）</span>,
                                    },
                                    {
                                        key: '2',
                                        label: <span onClick={() => applyChange(2)}>金额变更（销售）</span>,
                                    },
                                    {
                                        key: '3',
                                        label: <span onClick={() => applyChange(0)}>产品变更</span>,
                                    },
                                ],
                            }}
                        >
                            <BaseButton
                                type="warning"
                                icon="icon-reformation"
                                iconType="font"
                                style={{ marginRight: 16 }}
                            >
                                结算变更
                            </BaseButton>
                        </Dropdown>
                    )}
                    {getPermission('pms_operation_settlement_todo_confirm') && (
                        <BaseModalButton
                            buttonType={'cancel'}
                            buttonName={'确认结算'}
                            buttonIcon={'icon-reformation'}
                            modalTitleIcon={'icon-r_termination'}
                            modalTitle={'确认结算'}
                            modalText={'确认要结算吗？'}
                            requestUrl={apiMap.settleConfirm}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getPreSettleList}
                            selectedKeys={selectedRowKeys}
                            operateText={'确认结算'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '3',
            label: '已结算',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('3')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getWaitSettleList}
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
                    {getPermission('pms_operation_settlement_todo_reject') && (
                        <BaseModalButton
                            buttonType={'danger'}
                            buttonName={'退回'}
                            buttonIcon={'icon-back3'}
                            modalTitleIcon={'icon-r_termination'}
                            modalTitle={'确认退回'}
                            modalText={'确认要把单据退回到预结算页面吗？'}
                            requestUrl={apiMap.settleOrderBack}
                            is_remark={true}
                            inputField={'remark'}
                            refreshList={getPreSettleList}
                            selectedKeys={selectedRowKeys}
                            operateText={'退回'}
                            resetKeys={() => setSelectedRowKeys([])}
                        />
                    )}
                </Table>
            ),
        },
    ];

    useEffect(() => {
        const LISTMAP: ObjType = {
            '1': getWaitSettleList,
            '2': getPreSettleList,
            '3': getPreSettleList,
        };
        withLoading(LISTMAP[activeKey]());
    }, [activeKey, pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
