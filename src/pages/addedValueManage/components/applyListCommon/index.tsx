import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseTabs } from '@/uiComponents';
import Button from './button';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams } from '@/utils/tools';
import { tabsStore } from '@/stores';
import { operateType } from '@/pages/addedValueManage/data';
import { columns } from './data';

type Props = {
    type: string;
};
const Index = ({ type }: Props) => {
    const { addTabKeys } = tabsStore;
    const [activeKey, setActiveKey] = useState<string>('-1');
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        pl_operaterecord: {
            operate_type: {
                is_null: -1,
                is_precision: 1,
                value: operateType[type],
            },
            tab_status: {
                is_null: -1,
                is_precision: 1,
                value: Number(activeKey), // -1 待处理, 0 已处理
            },
            operate_time: {
                order_type: 'DESC',
            },
        },
    });

    useEffect(() => {
        applyPage();
    }, [activeKey, pagesObj, requestParams]);

    // 合同列表
    const applyPage = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.applyPage, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: requestParams,
            // data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = { id: item.m_contract.id };
                // columns.forEach((subItem: ObjType) => {
                //     obj[subItem.dataIndex] = item[subItem.props.tableName][subItem.alias || subItem.dataIndex];
                // });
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

    const tabChange = (key: string) => {
        const params = JSON.parse(JSON.stringify(requestParams));
        params.pl_operaterecord.tab_status.value = Number(key);
        setActiveKey(key);
        setRequestParams(params);
    };

    // 复选框事件
    const onSelectChange = useCallback((selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const tableItem = useMemo(() => {
        return (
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
                paginationPosition={'bottom'}
                scroll={{ x: 1800, y: 'calc(100vh - 340px)' }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={applyPage}
                //    onDownload={downloadChange({
                //        api: apiMap.applyPageExport,
                //        databaseTable: 'm_contract',
                //        ids: selectedRowKeys,
                //        pagination: pagesObj,
                //        requestParams: handleRequestParams(requestParams, fieldsMap),
                //    })}
            >
                <div onClick={() => addTabKeys('addValueApplyDetail')}>去启用详情</div>
                <div onClick={() => addTabKeys('addValueApplyPreviewDetail')}>去提前启用详情</div>
                <Button activeKey={activeKey} selectedRowKeys={selectedRowKeys} list={applyPage} />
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
                        key: '-1',
                        label: '待提交',
                        children: tableItem,
                    },
                    {
                        key: '0',
                        label: '已提交',
                        children: tableItem,
                    },
                ]}
            />
        </div>
    );
};
export default Index;
