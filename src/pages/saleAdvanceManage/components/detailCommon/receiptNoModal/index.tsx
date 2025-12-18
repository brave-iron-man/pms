import React, { useEffect, useState, useCallback, useRef } from 'react';
import { message, FormInstance, Table, Input, Space, Button } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import type { FilterDropdownProps } from 'antd/es/table/interface';
import type { InputRef } from 'antd';
import { BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';

interface Props {
    form: FormInstance;
    open: boolean;
    setOpen: (open: boolean) => void;
}
const Index = ({ open, setOpen, form }: Props) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const searchInput = useRef<InputRef>(null);

    useEffect(() => {
        open && getAdvanceReceiptData();
    }, [open]);

    // 获取垫款申请详情
    const getAdvanceReceiptData = async (params = {}) => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.getAdvanceReceiptData, params);
        if (status.value !== 200) {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(data.receiptInfo || []);
        setSelectedRowKeys([]);
        setSelectedRows([]);
    };

    // 复选框事件
    const onSelectChange = useCallback((selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    }, []);

    const handleOk = async () => {
        if (!selectedRows.length) {
            message.warning('请选择要操作的数据！');
            return;
        }
        setOpen(false);
        form.setFieldsValue({
            ...form.getFieldsValue(),
            name_cn: selectedRows[0].customer_name,
            part_b_company: selectedRows[0].part_b_company,
            payment_date: selectedRows[0].payment_date,
            receipt_amount: selectedRows[0].receipt_amount,
            un_verification_amount: selectedRows[0].un_verification_amount,
            un_make_advances_amount: selectedRows[0].un_make_advances_amount,
            receipt_no: selectedRows[0].receipt_no,
            receipt_remark: selectedRows[0].remark,
        });
    };

    // 自定义高亮函数，替代Highlighter组件
    const highlightText = (text: string, searchWords: string[]): React.ReactNode => {
        if (!text || !searchWords || searchWords.length === 0) {
            return text;
        }

        let highlightedText = text;
        // 对每个搜索词进行高亮处理
        searchWords.forEach((word) => {
            if (word) {
                const regex = new RegExp(`(${word})`, 'gi');
                highlightedText = highlightedText.replace(
                    regex,
                    '<mark style="background-color: #ffc069; padding: 0;">$1</mark>'
                );
            }
        });

        return <span dangerouslySetInnerHTML={{ __html: highlightedText }} />;
    };

    const getColumnSearchProps = (dataIndex: string) => ({
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }: FilterDropdownProps) => (
            <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
                <Input
                    ref={searchInput}
                    placeholder="搜索收款单号"
                    value={selectedKeys[0]}
                    onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => {
                        confirm();
                        setSearchText(selectedKeys[0] as string);
                        setSearchedColumn(dataIndex);
                        // 调用搜索接口
                        getAdvanceReceiptData({ receipt_no: selectedKeys[0] });
                    }}
                    style={{ marginBottom: 8, display: 'block' }}
                />
                <Space>
                    <Button
                        type="primary"
                        onClick={() => {
                            confirm();
                            setSearchText(selectedKeys[0] as string);
                            setSearchedColumn(dataIndex);
                            // 调用搜索接口
                            getAdvanceReceiptData({ receipt_no: selectedKeys[0] });
                        }}
                        icon={<SearchOutlined />}
                        size="small"
                        style={{ width: 90 }}
                    >
                        搜索
                    </Button>
                    <Button
                        onClick={() => {
                            clearFilters!();
                            setSearchText('');
                            // 清除搜索条件后重新加载
                            getAdvanceReceiptData();
                        }}
                        size="small"
                        style={{ width: 90 }}
                    >
                        重置
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />,
        filterDropdownProps: (visible: boolean) => {
            if (visible) {
                setTimeout(() => searchInput.current?.select(), 100);
            }
        },
        render: (text: any) => {
            const displayText = text || '-';
            return searchedColumn === dataIndex ? highlightText(displayText.toString(), [searchText]) : displayText;
        },
    });

    const columns: ObjType[] = [
        {
            title: '序号',
            dataIndex: 'sort_num',
            width: 60,
            fixed: 'left',
            align: 'center',
            render: (text: any, record: ObjType, index: number) => index + 1,
        },
        {
            title: '收款单号',
            dataIndex: 'receipt_no',
            width: 150,
            fixed: 'left',
            align: 'center',
            ...getColumnSearchProps('receipt_no'),
        },
        {
            title: '认款单号',
            dataIndex: 'acknowledge_no',
            width: 150,
            align: 'center',
        },
        {
            title: '收款金额',
            dataIndex: 'receipt_amount',
            width: 120,
            align: 'center',
        },
        {
            title: '未核销金额',
            dataIndex: 'un_verification_amount',
            width: 150,
            align: 'center',
        },
        {
            title: '付款日期',
            dataIndex: 'payment_date',
            width: 180,
            align: 'center',
        },
        {
            title: '收款单位',
            dataIndex: 'part_b_company',
            width: 400,
            align: 'center',
        },
        {
            title: '付款单位',
            dataIndex: 'customer_name',
            width: 400,
            align: 'center',
        },
        {
            title: '收款单备注',
            dataIndex: 'remark',
            width: 180,
            align: 'center',
        },
    ];

    return (
        <BaseModal width={1200} title="收款单列表" open={open} onCancel={() => setOpen(false)} onOk={handleOk}>
            <Table
                virtual={true}
                rowKey="receipt_no"
                columns={columns}
                loading={loading}
                dataSource={dataSource}
                scroll={{ x: 1850, y: 600 }}
                rowSelection={{
                    type: 'radio',
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                pagination={false}
            />
        </BaseModal>
    );
};
export default Index;
