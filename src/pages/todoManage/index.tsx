import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { message, Tooltip, Tag } from 'antd';
import Table from '@/components/table';
import request, { apiMap } from '@/server';
import { getItem } from '@/utils/tools';
import { columnsMap, tagColorMap, nodeState, workflowChange } from './data';
import { BaseIcon, BaseTabs } from '@/uiComponents';
import style from './index.module.scss';

const listApiMap: Record<string, string> = {
    todoHandle: apiMap.workflowBusiness,
    todoHandled: apiMap.fetchCompletedTasks,
};
const Index = () => {
    const navigate = useNavigate();
    const [activeKey, setActiveKey] = useState<string>('1');
    const [loading, setLoading] = useState<boolean>(false);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});
    // 待办列表
    const workflowList = async () => {
        setLoading(true);
        const params: ObjType = {};
        for (let k in requestParams.worflow_node) {
            const obj = requestParams.worflow_node[k];
            if (obj.order_type) {
                params.sort_param = [
                    {
                        column: k,
                        asc: obj.order_type === 'ASC',
                    },
                ];
            }
            if (k === 'workflow_name') {
                params.workflow_id = obj.values;
            } else {
                params[k] = obj.value ?? obj.values;
            }
        }

        const { data, code, msg } = await request.post(listApiMap[activeKey === '1' ? 'todoHandle' : 'todoHandled'], {
            ...params,
            page_param: {
                current: pagesObj.page,
                size: pagesObj.size,
            },
            deal_user_id: getItem('userStore')?.userInfo?.id,
        });
        if (code === 200) {
            const arr: ObjType[] = [];
            data.records.forEach((item: ObjType, index: number) => {
                const subject = `${item.create_user}发起的${item.business_name}待您审核，请点击单据编码查询详情。`;
                arr.push({
                    ...item,
                    sort_num: index + 1,
                    node_state: <Tag color={tagColorMap[item.node_state]}>{nodeState[item.node_state]}</Tag>,
                    business_no: (
                        <span
                            className="global-highlight-entry"
                            onClick={() =>
                                workflowChange({
                                    page: activeKey === '1' ? 'todoHandle' : 'todoHandled',
                                    navigate,
                                    department: item.department,
                                    workflow_node: item.workflow_id,
                                    business_id: item.business_id,
                                    business_no: item.business_no,
                                    businsess_json: JSON.parse(item.businsess_json || '{}'),
                                    list: workflowList,
                                })
                            }
                        >
                            {item.business_no}
                        </span>
                    ),
                    subject: (
                        <Tooltip title={subject}>
                            <span>{subject}</span>
                        </Tooltip>
                    ),
                });
            });
            setLoading(false);
            setDataSource(arr);
            setListData({
                count: 0,
                result: data,
                total_size: data?.total || 0,
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
    };

    const tabItems = [
        {
            key: '1',
            label: '待处理',
            children: (
                <div className={style.tableWrap}>
                    <Table
                        style={{ marginTop: 20 }}
                        loading={loading}
                        showSetColumn={false}
                        listData={listData}
                        pageSize={pagesObj}
                        columns={columnsMap.todoHandle}
                        dataSource={dataSource}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        setPagesObj={setPagesObj}
                        paginationPosition={'bottom'}
                        scroll={{ y: screen.availHeight - 480 }}
                        onRefresh={workflowList}
                    />
                </div>
            ),
        },
        {
            key: '2',
            label: '已处理',
            children: (
                <div className={style.tableWrap}>
                    <Table
                        style={{ marginTop: 20 }}
                        loading={loading}
                        showSetColumn={false}
                        listData={listData}
                        pageSize={pagesObj}
                        columns={columnsMap.todoHandled}
                        dataSource={dataSource}
                        requestParams={requestParams}
                        setRequestParams={setRequestParams}
                        setPagesObj={setPagesObj}
                        paginationPosition={'bottom'}
                        scroll={{ y: screen.availHeight - 480 }}
                        onRefresh={workflowList}
                    />
                </div>
            ),
        },
    ];

    const tabChange = useCallback((key: string) => {
        setActiveKey(key);
    }, []);

    useEffect(() => {
        workflowList();
    }, [pagesObj, requestParams, activeKey]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};
export default Index;
