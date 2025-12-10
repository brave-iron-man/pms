import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Input, message } from 'antd';
import { BaseModal } from '@/uiComponents';
import { PlusOutlined } from '@ant-design/icons';
import Table from '@/components/table';
import request, { apiMap } from '@/server';
import { useLoading } from '@/hooks';

interface IProps {
    value?: string;
    onChange?: (value: string, data?: ObjType) => void;
    disabled?: boolean;
    sales: string;
}

const Index: React.FC<IProps> = (props) => {
    const { value, onChange, sales, disabled } = props;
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
            title: '合同编号',
            dataIndex: 'contract_code',
            key: 'contract_code',
            width: 120,
            props: {
                tableName: 'm_contract',
                multiSearch: true,
            },
        },
        {
            title: '合同生效日期',
            dataIndex: 'effective_date',
            key: 'effective_date',
            width: 150,
            props: {
                tableName: 'm_contract',
                showTime: true,
            },
        },
        {
            title: '合同名称',
            dataIndex: 'contract_name',
            key: 'contract_name',
            width: 350,
            props: {
                tableName: 'm_contract',
                singleSearch: true,
            },
        },
        {
            title: '客户单位',
            dataIndex: 'customer_unit',
            key: 'customer_unit',
            width: 120,
            props: {
                tableName: 'm_customer',
                singleSearch: true,
            },
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            key: 'customer_name',
            width: 120,
            props: {
                tableName: 'm_contact',
                singleSearch: true,
            },
        },
        {
            title: '课题组',
            dataIndex: 'project_group',
            key: 'project_group',
            width: 120,
            props: {
                tableName: 'm_group',
                singleSearch: true,
            },
        },
    ];

    const onSelectChange = useCallback((selectedRowKeys: any, newSelectRows: any) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(newSelectRows);
    }, []);

    const requestData = useMemo(() => {
        const data = JSON.parse(JSON.stringify(requestParams));
        const { m_contract, m_customer, m_contact, m_group } = requestParams;
        if (m_contract?.contract_name) {
            data.m_contract['name_cn'] = m_contract.contract_name;
            delete data.m_contract.contract_name;
        }
        if (m_customer?.customer_unit) {
            data.m_contract['name_cn'] = m_customer.customer_unit;
            delete data.m_customer.customer_unit;
        }
        if (m_contact?.customer_name) {
            data.m_contact['name_cn'] = m_contact.customer_name;
            delete data.m_contact.customer_name;
        }
        if (m_group?.group_name) {
            data.m_group['name_cn'] = m_group.group_name;
            delete data.m_group.group_name;
        }
        return data;
    }, [requestParams]);

    const getContractList = useCallback(async () => {
        try {
            const { status, data } = await request.post(apiMap.getContractBySalesman, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestData,
            });
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.m_contract.id,
                        contract_code: item.m_contract.contract_code,
                        effective_date: item.m_contract.effective_date,
                        contract_name: item.m_contract.name_cn,
                        customer_unit: item.m_customer.name_cn,
                        customer_name: item.m_contact.name_cn,
                        project_group: item.m_group.name_cn,
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (error) {
            console.log(error);
        }
    }, [requestData]);

    const handleOK = () => {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0]) {
            onChange?.(selectedRows[0].contract_code, selectedRows[0]);
        }
        setOpen(false);
    };

    const openModal = () => {
        if (!sales) {
            message.warning('销售不能为空！');
            return;
        }
        setOpen(true);
    };

    const handleClose = () => {
        setRequestParams({
            m_contract: {
                sale_man_id: {
                    value: sales,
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
            withLoading(getContractList());
        }
    }, [open, pagesObj, requestData]);

    useEffect(() => {
        setRequestParams({
            m_contract: {
                sale_man_id: {
                    value: sales,
                    is_null: -1,
                    is_precision: -1,
                    order_type: 'DESC',
                },
            },
        });
    }, [sales]);

    return (
        <>
            <Input
                value={value}
                placeholder={'请选择合同编号'}
                disabled={disabled}
                addonAfter={
                    <PlusOutlined onClick={openModal} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                }
            />
            <BaseModal
                width={1200}
                open={open}
                title={'合同编号'}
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
                    scroll={{ x: 1400, y: 'calc(100vh - 340px)' }}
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
