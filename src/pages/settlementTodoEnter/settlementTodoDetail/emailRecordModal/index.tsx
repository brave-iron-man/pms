import React, { useState, useEffect } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';

const columns: ObjType[] = [
    {
        title: '时间',
        dataIndex: 'time',
        props: {
            tableName: '',
            showTime: true,
        },
    },
];

interface Props {
    id: string;
    open: boolean;
    setOpen: (value: boolean) => void;
}
const Index = ({ id, open, setOpen }: Props) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    useEffect(() => {
        setRequestParams({
            p_emailsendsummary: {
                id: {
                    value: id,
                    is_null: -1,
                    is_precision: 1,
                },
            },
        });
    }, [open]);

    useEffect(() => {
        open && getEmailSendRecord();
    }, [pagesObj, requestParams]);
    const getEmailSendRecord = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.getEmailSendRecord, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: requestParams,
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                arr.push(item.p_emailrecord);
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(arr);
        setListData(data);
    };
    return (
        <BaseModal
            title="邮件发送记录"
            width={300}
            open={open}
            onCancel={() => setOpen(false)}
            onOk={() => setOpen(false)}
        >
            <Table
                // style={{ marginTop: '20px' }}
                columns={columns}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                scroll={{ y: 600 }}
                onRefresh={getEmailSendRecord}
            />
        </BaseModal>
    );
};
export default Index;
