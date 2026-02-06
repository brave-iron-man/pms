import React, { useCallback, useEffect, useMemo, useState, Fragment } from 'react';
import { Popover } from 'antd';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { settlementManageStore, tabsStore } from '@/stores';
import { columns } from './data';

const Index = () => {
    const { addTabKeys } = tabsStore;
    const { setSettlementOrderSummary } = settlementManageStore;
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
        },
    });

    // 待提交列表
    const getReviewList = async () => {
        try {
            const res = await request.post(apiMap.getSettlementSummaryList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.p_settlement.id,
                        settlement_code: item.p_settlement.settlement_code,
                        status: item.p_settlement.status,
                        task_code: getProposalCodes(item.o_proposaltask.task_code, item.o_proposaltask.id),
                        settle_num: item.p_settlement.settle_num,
                        settle_amount: item.p_settlement.settle_amount,
                        storage_codes: item.o_proposaltask.storage_codes,
                        contract_code: item.m_contract.contract_code,
                        total_collected_amount: item.m_contract.total_collected_amount,
                        invoiced_amount: item.m_contract.invoiced_amount,
                        sub_project_code: item.o_proposaltask.sub_project_code,
                        name_cn: item.m_contact.name_cn,
                        sale_man: item.m_contract.sale_man,
                        product_name: item.m_product.name_cn,
                        productline_name: item.m_productline.name_cn,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        operate_remark: item.pl_operaterecord.operate_remark,
                        operate_time: item.pl_operaterecord.operate_time,
                        sale_dept: item.sale_dept,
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
            const { status, data } = await request.post(apiMap.excelSettlementSummaryList, {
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
                        e.preventDefault();
                        setSettlementOrderSummary({
                            disabled: true,
                            proposal_id: ids[i],
                        });
                        addTabKeys('settlementOrderSummaryDetail');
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

    const onSelectChange = useCallback((selectedRowKeys: any) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    useEffect(() => {
        withLoading(getReviewList());
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <div style={{ marginTop: '10px' }}>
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
                    scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                />
            </div>
        </div>
    );
};

export default Index;
