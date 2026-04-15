import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseTabs, BaseButton } from '@/uiComponents';
import ReceiptNoApplyModal from './receiptNoApplyModal';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams, getPermission } from '@/utils/tools';
import { tabsStore, advanceManageStore, saleAdvanceManageStore } from '@/stores';
import { columns } from './data';

const pageMap: ObjType = {
    receiptData: {
        detail: 'receiptDataDetail',
        setData: advanceManageStore.setReceiptData,
    },
    saleReceiptData: {
        detail: 'saleReceiptDataDetail',
        setData: saleAdvanceManageStore.setSaleReceiptData,
    },
};

interface Props {
    page?: string;
}
const Index = ({ page = 'receiptData' }: Props) => {
    const { addTabKeys } = tabsStore;
    const [open, setOpen] = useState<boolean>(false);
    const [receiptNo, setReceiptNo] = useState<string>('');
    const [activeKey, setActiveKey] = useState<string>('0');
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        m_receipt: {
            un_verification_amount: {
                value: 0.01,
                is_null: -1,
                is_precision: -1,
            },
            un_make_advances_amount: {
                value: 0.01,
                is_null: -1,
                is_precision: -1,
            },
        },
    });

    useEffect(() => {
        getAdvanceReceiptList();
    }, [activeKey, pagesObj, requestParams]);

    // 合同列表
    const getAdvanceReceiptList = async () => {
        setLoading(true);
        keepDefaultCondition();
        const { data, status, msg } = await request.post(apiMap.getAdvanceReceiptList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: requestParams,
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = {
                    id: item.m_receipt.id,
                    receiptNo: item.m_receipt.receipt_no,
                };
                columns.forEach((subItem: ObjType) => {
                    if (activeKey === '1' && subItem.dataIndex === 'receipt_no') {
                        obj[subItem.dataIndex] = addHighlightEntrance(item, subItem);
                    } else {
                        obj[subItem.dataIndex] = item[subItem.props.tableName][subItem.dataIndex];
                    }
                });
                arr.push(obj);
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(arr);
        setSelectedRowKeys([]);
        setListData(data);
    };

    const addHighlightEntrance = (item: ObjType, subItem: ObjType) => {
        return (
            <span
                className="global-highlight-entry"
                onClick={() => {
                    setOpen(true);
                    setReceiptNo(item.m_receipt.receipt_no);
                }}
            >
                {item[subItem.props.tableName][subItem.dataIndex]}
            </span>
        );
    };

    const keepDefaultCondition = () => {
        if (requestParams.m_receipt.un_verification_amount?.value) {
            requestParams.m_receipt.un_verification_amount.value = Number(
                requestParams.m_receipt.un_verification_amount?.value,
            );
        }
        if (requestParams.m_receipt.un_make_advances_amount?.value) {
            requestParams.m_receipt.un_make_advances_amount.value = Number(
                requestParams.m_receipt.un_make_advances_amount.value,
            );
        }

        const un_verification_amount = requestParams.m_receipt.un_verification_amount?.value;
        const un_make_advances_amount = requestParams.m_receipt.un_make_advances_amount?.value;
        if (activeKey === '0') {
            if (!un_verification_amount && un_verification_amount !== 0) {
                requestParams.m_receipt.un_verification_amount = {
                    ...requestParams.m_receipt.un_verification_amount,
                    value: 0.01,
                    is_null: -1,
                    is_precision: -1,
                };
            }
            if (!un_make_advances_amount && un_make_advances_amount !== 0) {
                requestParams.m_receipt.un_make_advances_amount = {
                    ...requestParams.m_receipt.un_make_advances_amount,
                    value: 0.01,
                    is_null: -1,
                    is_precision: -1,
                };
            }
        } else if (activeKey === '1') {
            if (!un_make_advances_amount && un_make_advances_amount !== 0) {
                requestParams.m_receipt.un_verification_amount = {
                    ...requestParams.m_receipt.un_verification_amount,
                    value: 0.01,
                    is_null: -1,
                    is_precision: -1,
                };
            }
            if (!un_make_advances_amount && un_make_advances_amount !== 0) {
                requestParams.m_receipt.un_make_advances_amount = {
                    ...requestParams.m_receipt.un_make_advances_amount,
                    value: 0,
                    is_null: -1,
                    is_precision: 1,
                };
            }
        } else if (activeKey === '2') {
            if (!un_verification_amount && un_verification_amount !== 0) {
                requestParams.m_receipt.un_verification_amount = {
                    ...requestParams.m_receipt.un_verification_amount,
                    value: 0,
                    is_null: -1,
                    is_precision: 1,
                };
            }
        }
    };
    const tabChange = (key: string) => {
        const params = JSON.parse(JSON.stringify(requestParams));
        if (key === '0') {
            params.m_receipt.un_verification_amount = {
                ...params.m_receipt.un_verification_amount,
                value: 0.01,
                is_null: -1,
                is_precision: -1,
            };
            params.m_receipt.un_make_advances_amount = {
                ...params.m_receipt.un_make_advances_amount,
                value: 0.01,
                is_null: -1,
                is_precision: -1,
            };
        } else if (key === '1') {
            params.m_receipt.un_verification_amount = {
                ...params.m_receipt.un_verification_amount,
                value: 0.01,
                is_null: -1,
                is_precision: -1,
            };
            params.m_receipt.un_make_advances_amount = {
                ...params.m_receipt.un_make_advances_amount,
                value: 0,
                is_null: -1,
                is_precision: 1,
            };
        } else {
            params.m_receipt.un_verification_amount = {
                ...params.m_receipt.un_verification_amount,
                value: 0,
                is_null: -1,
                is_precision: 1,
            };

            delete params.m_receipt.un_make_advances_amount;
        }
        setActiveKey(key);
        setRequestParams(params);
        setPagesObj({ page: 1, size: 100 });
        setDataSource([]);
        setLoading(false);
        setListData(undefined);
        setSelectedRowKeys([]);
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    };

    const tableItem = useMemo(() => {
        return (columns: ObjType[]) => (
            <Table
                style={{ marginTop: '20px' }}
                rowKey="receiptNo"
                columns={columns}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                paginationPosition={'bottom'}
                scroll={{ x: 3090, y: screen.availHeight - 480 }}
                rowSelection={{
                    type: 'radio',
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={getAdvanceReceiptList}
                onDownload={downloadChange({
                    api: apiMap.getAdvanceReceiptListExport,
                    databaseTable: 'm_receipt',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams,
                })}
            >
                {activeKey === '0' &&
                    getPermission(
                        page === 'receiptData' ? 'pms_business_advance_data_claim' : 'pms_sale_advance_data_claim',
                    ) && (
                        <BaseButton
                            type="primary"
                            icon="icon-advance_claim"
                            iconType="font"
                            onClick={() => {
                                if (!selectedRowKeys.length) {
                                    message.warning('请选择要操作的数据！');
                                    return;
                                }
                                pageMap[page].setData({
                                    type: 'receipt',
                                    name_cn: selectedRows[0].name_cn,
                                    part_b_company: selectedRows[0].part_b_company,
                                    payment_date: selectedRows[0].payment_date,
                                    receipt_amount: selectedRows[0].receipt_amount,
                                    un_verification_amount: selectedRows[0].un_verification_amount,
                                    un_make_advances_amount: selectedRows[0].un_make_advances_amount,
                                    remark: selectedRows[0].remark,
                                    receipt_no: selectedRowKeys[0],
                                    list: getAdvanceReceiptList,
                                });
                                addTabKeys(pageMap[page].detail);
                            }}
                        >
                            垫款认领
                        </BaseButton>
                    )}
            </Table>
        );
    }, [activeKey, loading, pagesObj, requestParams, dataSource, selectedRowKeys]);

    return (
        <div className="global-container">
            <BaseTabs
                activeKey={activeKey}
                onChange={tabChange}
                items={[
                    {
                        key: '0',
                        label: '未核销/未认领收款单',
                        children: tableItem(columns),
                    },
                    {
                        key: '1',
                        label: '已认领收款单',
                        children: tableItem(columns),
                    },
                    {
                        key: '2',
                        label: '已核销收款单',
                        children: tableItem(columns),
                    },
                ]}
            />
            <ReceiptNoApplyModal receipt_no={receiptNo} open={open} setOpen={setOpen} />
        </div>
    );
};
export default Index;
