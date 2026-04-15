import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Input, message, Table } from 'antd';
import { BaseModal } from '@/uiComponents';
import { PlusOutlined } from '@ant-design/icons';
import request, { apiMap } from '@/server';
import { useLoading } from '@/hooks';

interface IProps {
    value?: string;
    onChange?: (value: string, id?: string) => void;
    disabled?: boolean;
    employee_id: string;
}

const Index: React.FC<IProps> = (props) => {
    const { value, onChange, employee_id, disabled } = props;
    const [open, setOpen] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [loading, withLoading] = useLoading();

    const column = [
        {
            title: '开题单号',
            dataIndex: 'task_code',
            key: 'task_code',
            width: 120,
        },
        {
            title: '开题金额',
            dataIndex: 'proposal_amount',
            key: 'proposal_amount',
            width: 150,
        },
        {
            title: '合同编号',
            dataIndex: 'contract_num',
            key: 'contract_num',
            width: 120,
        },
        {
            title: '子项目编号',
            dataIndex: 'sub_project_code',
            key: 'sub_project_code',
            width: 120,
        },
        {
            title: '客户单位',
            dataIndex: 'company_a_name',
            key: 'company_a_name',
            width: 120,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            key: 'customer_name',
            width: 120,
        },
        {
            title: '销售姓名',
            dataIndex: 'sale_man',
            key: 'sale_man',
            width: 120,
        },
    ];

    const onSelectChange = useCallback((selectedRowKeys: any, newSelectRows: any) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(newSelectRows);
    }, []);

    const openModal = useCallback(() => {
        if (!employee_id) {
            message.warning('销售不能为空！');
            return;
        }
        setOpen(true);
    }, [employee_id]);

    const getProposaltaskList = async () => {
        try {
            const { status, data } = await request.get(apiMap.getProposalCodeInfo, {
                employee_id: 'df8r4b65f75bf92hf75bf120hf72fh85',
            });
            if (status.value === 200) {
                setDataSource(data.proposalTaskList);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleOK = () => {
        onChange?.(selectedRows[0].task_code, selectedRows[0].id);
        setOpen(false);
    };

    const handleClose = () => {
        setDataSource([]);
        setSelectedRowKeys([]);
        setSelectedRows([]);
    };

    useEffect(() => {
        if (open) {
            withLoading(getProposaltaskList());
        }
    }, [open, employee_id]);

    return (
        <>
            <Input
                value={value}
                placeholder={'请选择开题单号'}
                disabled={disabled}
                addonAfter={
                    <PlusOutlined
                        onClick={openModal}
                        style={{
                            width: '16px',
                            height: '16px',
                            cursor: 'pointer',
                            pointerEvents: disabled ? 'none' : 'auto',
                        }}
                    />
                }
            />
            <BaseModal
                width={1200}
                open={open}
                title={'开题单号'}
                onCancel={() => setOpen(false)}
                onOk={handleOK}
                afterClose={handleClose}
            >
                <Table
                    columns={column}
                    loading={loading}
                    dataSource={dataSource}
                    scroll={{ y: screen.availHeight - 480 }}
                    rowKey={'id'}
                    rowSelection={{
                        type: 'radio',
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                />
            </BaseModal>
        </>
    );
};

export default Index;
