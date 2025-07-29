import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams } from '@/utils/tools';
import { columns, fieldsMap } from './data';

interface IProps {
    receipt_no: string;
    open: boolean;
    setOpen: (open: boolean) => void;
}
const Index = ({ receipt_no, open, setOpen }: IProps) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    useEffect(() => {
        setRequestParams({
            p_advances: {
                receipt_no: {
                    value: receipt_no,
                    is_null: -1,
                    is_precision: 1,
                },
            },
            pl_operaterecord: {
                operate_type: {
                    is_null: -1,
                    is_precision: 1,
                    value: 1901,
                },
                tab_status: { is_null: -1, is_precision: 1, value: 0 },
                operate_time: { order_type: 'DESC' },
            },
        });
    }, [open]);

    useEffect(() => {
        if (open) {
            getAdvanceList();
        }
    }, [pagesObj, requestParams]);

    // 合同列表
    const getAdvanceList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.getAdvanceList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.p_advances.id };
                columns.forEach((subItem: ObjType) => {
                    obj[subItem.dataIndex] = item[subItem.props.tableName][subItem.alias || subItem.dataIndex];
                });
                arr.push(obj);
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(arr);
        setListData(data);
        setSelectedRowKeys([]);
    };

    // 复选框事件
    const onSelectChange = useCallback((selectedRowKeys: React.Key[]) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    return (
        <BaseModal width={1200} open={open} title="垫款认领申请列表" onCancel={() => setOpen(false)} footer={null}>
            <Table
                style={{ marginTop: '20px' }}
                columns={columns}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                scroll={{ x: 1800, y: 600 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={getAdvanceList}
                onDownload={downloadChange({
                    api: apiMap.getAdvanceListExport,
                    databaseTable: 'p_advances',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams: handleRequestParams(requestParams, fieldsMap),
                })}
            />
        </BaseModal>
    );
};
export default Index;
