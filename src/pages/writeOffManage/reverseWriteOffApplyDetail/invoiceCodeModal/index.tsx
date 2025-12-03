import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Input, message } from 'antd';
import { BaseModal } from '@/uiComponents';
import { PlusOutlined } from '@ant-design/icons';
import Table from '@/components/table';
import request, { apiMap } from '@/server';
import { useLoading } from '@/hooks';

interface IProps {
    value?: string;
    onChange?: (value: string) => void;
    disabled?: boolean;
    codes: string;
}

const Index: React.FC<IProps> = (props) => {
    const { value, onChange, codes, disabled } = props;
    const [open, setOpen] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});
    const [loading, withLoading] = useLoading();

    const column = [
        {
            title: '发票号',
            dataIndex: 'invoice_no',
            key: 'invoice_no',
            width: 120,
            props: {
                tableName: 'm_invoice',
                singleSearch: true,
            },
        },
        {
            title: '开票日期',
            dataIndex: 'invoice_date',
            key: 'invoice_date',
            width: 150,
            props: {
                tableName: 'm_invoice',
                showTime: true,
            },
        },
        {
            title: '发票金额',
            dataIndex: 'total_amount',
            key: 'total_amount',
            width: 120,
            props: {
                tableName: 'm_invoice',
                rangeSearch: true,
            },
        },
        {
            title: '发票类型',
            dataIndex: 'type',
            key: 'type',
            width: 120,
            props: {
                tableName: 'm_invoice',
                singleSearch: true,
            },
        },
    ];

    const onSelectChange = useCallback((selectedRowKeys: any, newSelectRows: any) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(newSelectRows);
    }, []);

    const openModal = useCallback(() => {
        if (!codes) {
            message.warning('请先选择合同编号');
            return;
        }
        setOpen(true);
    }, [codes]);

    const getInvoiceList = useCallback(async () => {
        try {
            const { status, data } = await request.post(apiMap.getInvoiceByContract, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            if (status.value === 200) {
                console.log(data);
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.m_contract.id + Math.random(),
                        invoice_no: item.m_invoice.invoice_no,
                        invoice_date: item.m_invoice.invoice_date,
                        total_amount: item.m_invoice.total_amount,
                        type: item.m_invoice.type,
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (error) {
            console.log(error);
        }
    }, [requestParams]);

    const handleOK = () => {
        onChange?.(selectedRows[0].invoice_no);
        setOpen(false);
    };

    const handleClose = () => {
        setRequestParams({
            m_contract: {
                contract_code: {
                    value: codes,
                    is_null: -1,
                    is_precision: -1,
                    order_type: 'DESC',
                },
            },
        });
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setDataSource([]);
    };

    useEffect(() => {
        if (open) {
            withLoading(getInvoiceList());
        }
    }, [open, pagesObj, requestParams]);

    useEffect(() => {
        setRequestParams({
            m_contract: {
                contract_code: {
                    value: codes,
                    is_null: -1,
                    is_precision: -1,
                    order_type: 'DESC',
                },
            },
        });
    }, [codes]);

    return (
        <>
            <Input
                value={value}
                placeholder={'请选择发票号'}
                disabled={disabled}
                addonAfter={
                    <PlusOutlined onClick={openModal} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                }
            />
            <BaseModal
                width={1200}
                open={open}
                title={'发票号'}
                onCancel={() => setOpen(false)}
                onOk={handleOK}
                afterClose={handleClose}
            >
                <Table
                    columns={column}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    showSetColumn={false}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'default'}
                    dataSource={dataSource}
                    scroll={{ y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        type: 'radio',
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                />
            </BaseModal>
        </>
    );
};

export default Index;
