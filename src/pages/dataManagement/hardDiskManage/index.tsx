import React, { useCallback, useEffect, useState } from 'react';
import { BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import BaseModalButton from '@/components/baseModalButton';
import AddStorageButton from './addStorageButton';
import SelectButtonModal from './selectButtonModal';
import { columns } from './data';
import { getPermission } from '@/utils/tools';

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('237');
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        m_harddisk: {},
    });

    // 硬盘列表
    const getReviewList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.hardDiskList + activeKey, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    if (activeKey === '0') {
                        return {
                            ...item.m_harddisk,
                            update_username: item.p_diskrecord.update_username,
                            update_time: item.p_diskrecord.update_time,
                        };
                    }
                    return item.m_harddisk;
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams, activeKey]);

    const downloadList = async () => {
        try {
            const { status, data } = await request.post(apiMap.exportHardDiskList + activeKey, {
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

    const tabChange = useCallback((key: string) => {
        setActiveKey(key);
        setSelectedRowKeys([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
        setRequestParams({});
    }, []);

    const onSelectChange = useCallback((selectedRowKeys: any) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const tabItems = [
        {
            key: '237',
            label: '已入库',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('1')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getReviewList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1800, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_data_disk_newEntry') && <AddStorageButton />}
                </Table>
            ),
        },
        {
            key: '238',
            label: '已出库',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getReviewList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1000, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_data_disk_confirmEntry') && (
                        <BaseModalButton
                            selectedKeys={selectedRowKeys}
                            buttonName={'确认入库'}
                            buttonType={'cancel'}
                            modalTitle={'确认入库'}
                            modalText={'是否确定返还信息？'}
                            is_remark={true}
                            inputField={'return_code'}
                            refreshList={getReviewList}
                            requestUrl={apiMap.storageIn}
                            operateText={'入库'}
                        />
                    )}

                    {getPermission('pms_operation_data_disk_abnormal') && (
                        <SelectButtonModal
                            selectedKeys={selectedRowKeys}
                            buttonName={'异常'}
                            buttonType={'danger'}
                            modalTitle={'异常操作'}
                            fields={'reason'}
                            modalText={'请选择异常原因'}
                            options={[
                                {
                                    label: '损坏',
                                    value: 1,
                                },
                                {
                                    label: '丢失',
                                    value: 2,
                                },
                                {
                                    label: '客购',
                                    value: 3,
                                },
                            ]}
                            requestUrl={apiMap.hardDiskException}
                            operateText={'异常'}
                        />
                    )}
                </Table>
            ),
        },
        {
            key: '0',
            label: '硬盘流水',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getReviewList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1000, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                ></Table>
            ),
        },
        {
            key: '239',
            label: '异常',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns('2')}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    onRefresh={getReviewList}
                    onDownload={downloadList}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'bottom'}
                    dataSource={dataSource}
                    scroll={{ x: 1000, y: screen.availHeight - 480 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                >
                    {getPermission('pms_operation_data_disk_settle') && (
                        <BaseModalButton
                            selectedKeys={selectedRowKeys}
                            buttonName={'结算'}
                            buttonType={'cancel'}
                            modalTitle={'结算操作'}
                            modalText={'请备注开题单号确认结算'}
                            is_remark={true}
                            inputField={'return_code'}
                            requestUrl={apiMap.storageIn}
                            operateText={'结算'}
                        />
                    )}
                </Table>
            ),
        },
    ];

    useEffect(() => {
        withLoading(getReviewList());
    }, [activeKey, pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
