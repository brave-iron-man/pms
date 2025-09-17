import React, { useCallback, useEffect, useState, Fragment } from 'react';
import { message, Popover } from 'antd';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { tabsStore, settlementManageStore } from '@/stores';
import { columns, columnsed } from './data';
import BaseModalButton from '@/components/baseModalButton';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const { setTerminateOrderSettle } = settlementManageStore;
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

    const getSummaryList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.finishOrderSettleList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.pl_operaterecord.id,
                        storage_code: item.o_ordertask.storage_code,
                        operate_time: item.proposalOperate.operate_time,
                        operate_remark: item.proposalOperate.operate_remark,
                        contract_code: item.o_ordertask.contract_code,
                        project_code: item.o_ordertask.project_code,
                        name_cn: item.m_contact.name_cn,
                        part_b_contact: item.m_contract.part_b_contact,
                        proposal_finish_num: item.o_ordertask.proposal_finish_num,
                        product_name: item.m_product.name_cn,
                        productline_name: item.m_productline.name_cn,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        remark: item.pl_operaterecord.operate_remark,
                        time: item.pl_operaterecord.operate_time,
                        outsource_unit: item.m_outsource.name_cn,
                        is_outsource: item.o_ordertask.is_outsource,
                        order_id: item.o_ordertask.id,
                        task_id: item.o_ordertask.id,
                        proposal_codes: getProposalCodes(
                            item.o_ordertask.proposal_codes,
                            item.o_ordertask.proposal_ids
                        ),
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
            const { status, data } = await request.post(apiMap.exportOrderSettleList, {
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

    const getProposalCodes = (proposalCodes: string, proposalIds: string) => {
        const codes = proposalCodes?.split(';') || [];
        const ids = proposalIds?.split(';') || [];
        const arr = codes.map((item, i) => (
            <div style={{ color: '#1677ff' }}>
                <a
                    key={item}
                    onClick={(e) => {
                        setTerminateOrderSettle({
                            disabled: true,
                            proposalId: ids[i],
                        });
                        addTabKeys('terminateOrderSettleDetail');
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
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                    }}
                >
                    {proposalCodes}
                </a>
            </Popover>
        );
    };

    const tabChange = (key: string) => {
        setActiveKey(key);
        setRequestParams({
            o_ordertask: {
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

    const onSelectChange = useCallback((selectedRowKeys: any, selectedRows: ObjType[]) => {
        setSelectedRows(selectedRows);
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    // 结算
    const settlementChange = () => {
        const selfArr: ObjType = [];
        const outsourceArr: ObjType = [];
        const storageCodes: string[] = [];
        const ordertaskIds: string[] = [];
        selectedRows.forEach((item) => {
            ordertaskIds.push(item.task_id);
            storageCodes.push(item.storage_code);
            if (item.is_outsource === 1) {
                outsourceArr.push(item);
            } else {
                selfArr.push(item);
            }
        });
        if (!selectedRows.length) {
            message.warning(`请至少选择一条数据！`);
            return;
        } else if (selectedRows.length > 1) {
            if (selfArr.length && outsourceArr.length) {
                message.warning('自产和委外订单不能一起结算！');
                return;
            }
            if (selectedRows.slice(1).some((item) => item.project_code !== selectedRows[0].project_code)) {
                message.warning('订单子项目不一致，不能一起开题，请重新选择订单！');
                return;
            }
            if (
                outsourceArr.length &&
                selectedRows.slice(1).some((item) => item.outsource_unit !== selectedRows[0].outsource_unit)
            ) {
                message.warning('订单的外包单位不一致，不能一起开题，请重新选择订单！');
                return;
            }
        }
        setTerminateOrderSettle({
            storageCodes,
            ordertaskIds,
            project_code: selectedRows[0].project_code,
            list: getSummaryList,
        });
        addTabKeys('terminateOrderSettleDetail');
    };
    const tabItems = [
        {
            key: '1',
            label: '待处理',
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
                    scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    <BaseButton type="cancel" icon="icon-statement_submit" onClick={settlementChange}>
                        结算
                    </BaseButton>
                    {/* <BaseModalButton
            buttonType={"cancel"}
            buttonName={"结算"}
            buttonIcon={"icon-statement_submit"}
            modalTitleIcon={"icon-statement_submit"}
            modalTitle={"复制操作"}
            modalText={"确定要把单据复制到分析代办吗？"}
            requestUrl={apiMap.copyToAnalysis}
            is_remark={true}
            inputField={"remark"}
            refreshList={getSummaryList}
            selectedKeys={selectedRowKeys}
            operateText={"复制"}
            resetKeys={() => setSelectedRowKeys([])}
          /> */}
                </Table>
            ),
        },
        {
            key: '2',
            label: '已处理',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columnsed}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getSummaryList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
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
