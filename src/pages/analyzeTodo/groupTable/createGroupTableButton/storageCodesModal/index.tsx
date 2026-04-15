import { useEffect, useState } from 'react';
import { BaseModal } from '@/uiComponents';
import { Input, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { columns } from './data';
import { useLoading } from '@/hooks';
import request, { apiMap } from '@/server';
import Table from '@/components/table';

interface IProps {
    value?: string;
    onChange?: (value: string, info?: ObjType) => void;
}

const Index: React.FC<IProps> = ({ value, onChange }) => {
    const [inputValue, setInputValue] = useState<string>(value || '');
    const [visible, setVisible] = useState<boolean>(false);
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<any>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [selectedRows, setSelectedRows] = useState<any>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        l_sampleorder: {},
    });

    const onSelectChange = (selectedRowKeys: any[], rows: ObjType[]) => {
        setSelectedRows(rows);
        setSelectedRowKeys(selectedRowKeys);
    };

    const getList = async () => {
        try {
            const res = await request.post(apiMap.getStorageCodesList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return { ...item.l_sampleorder, name_cn: item.m_product.name_cn };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const handleOK = () => {
        if (selectedRows.length !== 1) {
            message.warning('请选择一条入库单号');
            return;
        }
        onChange?.(selectedRows[0].storage_code, selectedRows[0]);
        setInputValue(selectedRows[0].storage_code);
        setVisible(false);
    };

    useEffect(() => {
        if (visible) {
            withLoading(getList());
        }
    }, [visible, pagesObj, requestParams]);

    return (
        <>
            <Input
                placeholder={'请选择入库单号'}
                value={inputValue}
                addonAfter={
                    <PlusOutlined
                        onClick={() => setVisible(true)}
                        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                    />
                }
            />
            <BaseModal title="入库单号" width={1200} open={visible} onCancel={() => setVisible(false)} onOk={handleOK}>
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    showSetColumn={false}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'default'}
                    dataSource={dataSource}
                    rowSelection={{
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
