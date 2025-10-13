import { useCallback, useEffect, useState } from 'react';
import { useLoading } from '@/hooks';
import { observer } from 'mobx-react-lite';
import request, { apiMap } from '@/server';
import Table from '@/components/table';

const Index = () => {
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        p_creditpool: {
            dept_level: {
                value: 3,
                is_null: -1,
                is_precision: 1,
            },
        },
    });

    const column: any = [
        {
            title: '所属区域',
            dataIndex: 'primers_code',
            width: 140,
            props: {
                tableName: 'b_bindex',
                singleSearch: true,
            },
        },
        {
            title: '所属人',
            dataIndex: 'apply_user',
            width: 120,
            props: {
                tableName: 'p_creditpool',
                singleSearch: true,
            },
        },
        {
            title: '总开题信用金额',
            dataIndex: 'rest_proposal_credit_quota',
            props: {
                tableName: 'p_creditpool',
                singleSearch: true,
            },
            width: 130,
        },
        {
            title: '总分析结果释放信用金额',
            dataIndex: 'rest_analysis_credit_quota',
            props: {
                tableName: 'p_creditpool',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '总原始数据释放信用金额',
            dataIndex: 'rest_raw_credit_quota',
            props: {
                tableName: 'p_creditpool',
                singleSearch: true,
            },
            width: 170,
        },
        {
            title: '操作人员',
            dataIndex: 'update_username',
            props: {
                tableName: 'p_creditpool',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '备注',
            dataIndex: 'remark',
            props: {
                tableName: 'p_creditpool',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '操作时间',
            dataIndex: 'update_time',
            width: 120,
            props: {
                tableName: 'p_creditpool',
                singleSearch: true,
            },
        },
    ];

    const getAreaList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.getCreditPoolInfo, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                setListData(data);
                console.log(data);
                const dataArr: ObjType[] = data.result.map((item: ObjType) => {
                    return item.p_creditpool;
                });
                setDataSource(dataArr);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams]);

    useEffect(() => {
        withLoading(getAreaList());
    }, [pagesObj, requestParams]);

    return (
        <div style={{ padding: '20px' }}>
            <Table
                columns={column}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                onRefresh={getAreaList}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                paginationPosition={'default'}
                dataSource={dataSource}
                setPagesObj={setPagesObj}
                scroll={{ x: 1500 }}
            />
        </div>
    );
};

export default observer(Index);
