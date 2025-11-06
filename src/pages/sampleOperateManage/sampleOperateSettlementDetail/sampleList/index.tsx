import React, { useEffect, useState } from 'react';
import { message } from 'antd';
import BaseTable from '@/components/table';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { columns } from './data';

interface Props {
    id: string;
}
const Index = ({ id }: Props) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100000,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    useEffect(() => {
        setRequestParams({
            o_proposaldetail: {
                task_id: {
                    value: id,
                    is_null: -1,
                    is_precision: 1,
                },
                psn_code: {
                    order_type: 'ASC',
                },
            },
        });
    }, [id]);

    useEffect(() => {
        if (id && id === requestParams.o_proposaldetail.task_id.value) {
            getProposalSampleList();
        }
    }, [pagesObj, requestParams]);

    // 开题单样本信息列表
    const getProposalSampleList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.getProposalSampleList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: requestParams,
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                arr.push(item.o_proposaldetail);
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setSelectedRowKeys([]);
        setDataSource(arr);
        setListData(data);
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[]) => {
        setSelectedRowKeys(selectedRowKeys);
    };

    return (
        <BaseTabs
            defaultActiveKey="1"
            items={[
                {
                    key: '1',
                    label: '此单样本',
                    children: (
                        <BaseTable
                            style={{ marginTop: '20px' }}
                            loading={loading}
                            listData={listData}
                            pageSize={pagesObj}
                            columns={columns}
                            dataSource={dataSource}
                            requestParams={requestParams}
                            setRequestParams={setRequestParams}
                            setPagesObj={setPagesObj}
                            scroll={{ x: 1800, y: 600 }}
                            rowSelection={{
                                selectedRowKeys: selectedRowKeys,
                                onChange: onSelectChange,
                            }}
                            pagination={false}
                            onRefresh={getProposalSampleList}
                            onDownload={downloadChange({
                                api: apiMap.getProposalSampleListExport,
                                databaseTable: 'o_proposaldetail',
                                ids: selectedRowKeys,
                                pagination: pagesObj,
                                requestParams,
                            })}
                        />
                    ),
                },
            ]}
        />
    );
};

export default Index;
