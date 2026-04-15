import { useCallback, useEffect, useState } from 'react';
import { useLoading } from '@/hooks';
import { observer } from 'mobx-react-lite';
import request from '@/server';
import Table from '@/components/table';
import { Container } from '@/uiComponents';

const Index = () => {
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    const column: any = [
        {
            title: '课题组',
            dataIndex: 'primers_code',
            width: 140,
            props: {
                tableName: 'b_bindex',
                singleSearch: true,
            },
        },
        {
            title: '待返还开题信用金额',
            dataIndex: 'inventory_status',
            width: 200,
            props: {
                tableName: 'b_bindex',
                rangeSearch: true,
            },
            render: (data: ObjType) => data?.label || '-',
        },
        {
            title: '未逾期开题信用金额',
            dataIndex: 'gene_name',
            props: {
                tableName: 'b_bindex',
                rangeSearch: true,
            },
            width: 200,
        },
        {
            title: '已逾期开题信用金额',
            dataIndex: 'primers_type',
            width: 200,
            render: (data: ObjType) => data?.label || '-',
        },
        {
            title: '开题信用金额平均核销周期/天',
            dataIndex: 'primers_name',
            width: 250,
        },
        {
            title: '待返还分析结果释放信用金额',
            dataIndex: 'primers_sequence',
            width: 250,
        },
        {
            title: '未逾期分析结果释放信用金额',
            dataIndex: 'fragment_length',
            width: 250,
        },
        {
            title: '已逾期分析结果释放信用金额',
            dataIndex: 'storage_code',
            width: 250,
        },
        {
            title: '分析结果释放信用金额平均核销周期/天',
            dataIndex: 'customer_name',
            width: 350,
        },
        {
            title: '待返还原始数据释放信用金额',
            dataIndex: 'base_num',
            width: 250,
        },
        {
            title: '未逾期原始数据释放信用金额',
            dataIndex: 'purification_method',
            width: 250,
        },
        {
            title: '已逾期原始数据释放信用金额',
            dataIndex: 'od_tube',
            width: 250,
        },
        {
            title: '原始数据释放信用金额平均核销周期/天',
            dataIndex: 'split_tube_num',
            width: 350,
        },
    ];

    const getPrimerList = useCallback(async () => {
        try {
            const res = await request.post(`/lib/primers/library/page`, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                setListData(data);
                const dataArr: ObjType[] = data.result.map((item: ObjType) => {
                    return {
                        ...item.b_bindex,
                        id: item.b_bindex.id,
                        storage_code: item.l_sampleorder.storage_code,
                        customer_name: item.l_sampleorder.customer_name,
                    };
                });
                setDataSource(dataArr);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams]);

    useEffect(() => {
        withLoading(getPrimerList());
    }, [pagesObj, requestParams]);

    return (
        <Container>
            <Table
                style={{ marginTop: '20px' }}
                columns={column}
                loading={loading}
                listData={listData}
                pageSize={pagesObj}
                onRefresh={getPrimerList}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                paginationPosition={'bottom'}
                dataSource={dataSource}
                setPagesObj={setPagesObj}
                scroll={{ x: 2000, y: screen.availHeight - 480 }}
            />
        </Container>
    );
};

export default observer(Index);
