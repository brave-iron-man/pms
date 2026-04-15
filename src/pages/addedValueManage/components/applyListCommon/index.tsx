import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { message } from 'antd';
import Table from '@/components/table';
import { BaseTabs } from '@/uiComponents';
import Button from './button';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import { handleRequestParams, getItem } from '@/utils/tools';
import { tabsStore, addValueManageStore, saleAddValueManageStore } from '@/stores';
import { operateType, pageDetailMap } from '@/pages/addedValueManage/data';
import { columsMap, fieldsMap } from './data';

const scrollX: ObjType = {
    apply: 3450,
    changeApply: 3760,
    disabledApply: 2890,
};

const typeMap: Record<string, any> = {
    business: {
        apply: {
            detail: pageDetailMap['business'].apply,
            setData: addValueManageStore.setAddValueApply,
        },
        changeApply: {
            detail: pageDetailMap['business'].changeApply,
            setData: addValueManageStore.setAddValueChangeApply,
        },
    },
    sale: {
        apply: {
            detail: pageDetailMap['sale'].apply,
            setData: saleAddValueManageStore.setSaleAddValueApply,
        },
        changeApply: {
            detail: pageDetailMap['sale'].changeApply,
            setData: saleAddValueManageStore.setSaleAddValueChangeApply,
        },
    },
};

const getDefaultParams = ({ page, activeKey }: ObjType) => {
    return {
        pl_operaterecord: {
            operate_type: {
                is_null: -1,
                is_precision: 1,
                value: operateType[page],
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
    };
};

const getWorkflowNode = ({ page, sub_type }: ObjType) => {
    // // type与sub_type都是按钮类型
    // // type: 0-启用、1-变更、2-禁用
    // // sub_type: 0-提前启用、1-启用、2-重新启用
    // 700是增值启用
    // 1000是增值提前启用
    // 800是增值禁用
    // 900是增值重新启用（增值禁用管理的启用）
    // 1100是增值变更
    if (page === 'apply') {
        // 重新启用、启用和提前启用
        return sub_type === 2 ? 900 : sub_type === 1 ? 700 : 1000;
    } else if (page === 'changeApply') {
        // 变更
        return 1100;
    }
    // else if (page === 'disabledApply') {
    //     // 禁用
    //     return 800;
    // }
};

type Props = {
    module?: string;
    page: string;
};
const Index = ({ module = 'business', page }: Props) => {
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
    const [requestParams, setRequestParams] = useState<ObjType>(getDefaultParams({ page, activeKey }));

    useEffect(() => {
        applyPage();
    }, [activeKey, pagesObj, requestParams]);

    // 合同列表
    const applyPage = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.applyPage, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, fieldsMap),
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                let obj: ObjType = {
                    id: item.p_increment.id,
                    contract_id: item.m_contract.id,
                };
                columsMap[page][activeKey].forEach((subItem: ObjType) => {
                    if (page !== 'disabledApply' && subItem.dataIndex === 'flow_no') {
                        obj[subItem.dataIndex] = addHighlightEntrance(item, subItem);
                    } else {
                        obj[subItem.dataIndex] = item[subItem.props.tableName][subItem.alias || subItem.dataIndex];
                    }
                });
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

    const addHighlightEntrance = (item: ObjType, subItem: ObjType) => {
        return (
            <span
                className="global-highlight-entry"
                onClick={() =>
                    goDetail({
                        id: item.p_increment.id,
                        contract_id: item.m_contract.id,
                        contract_code: item.m_contract.contract_code,
                        sub_type: item.p_increment.sub_type,
                        workflow_node: getWorkflowNode({
                            page,
                            sub_type: item.p_increment.sub_type,
                        }),
                    })
                }
            >
                {item[subItem.props.tableName][subItem.alias || subItem.dataIndex]}
            </span>
        );
    };

    // 去详情
    const goDetail = (params: Record<string, any>) => {
        typeMap[module][page].setData({
            page,
            ...params,
            activeKey,
            list: applyPage,
            title:
                page === 'changeApply'
                    ? '增值变更申请详情'
                    : params.sub_type
                      ? '增值启用申请详情'
                      : '增值提前启用申请详情',
        });
        addTabKeys(typeMap[module][page].detail);
    };
    const tabChange = (key: string) => {
        setActiveKey(key);
        setSelectedRowKeys([]);
        setListData(undefined);
        setDataSource([]);
        setLoading(false);
        setPagesObj({
            page: 1,
            size: 100,
        });
        setRequestParams(getDefaultParams({ page, activeKey: key }));
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
    };

    const tableItem = useMemo(() => {
        return (
            <Table
                style={{ marginTop: '20px' }}
                columns={columsMap[page][activeKey]}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                dataSource={dataSource}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                setPagesObj={setPagesObj}
                paginationPosition={'bottom'}
                scroll={{ x: scrollX[page], y: screen.availHeight - 480 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={applyPage}
                onDownload={downloadChange({
                    api: apiMap.applyPageExport,
                    databaseTable: 'p_increment',
                    ids: selectedRowKeys,
                    pagination: pagesObj,
                    requestParams: handleRequestParams(requestParams, fieldsMap),
                })}
            >
                <Button
                    page={page}
                    module={module}
                    activeKey={activeKey}
                    selectedRowKeys={selectedRowKeys}
                    list={applyPage}
                />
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
