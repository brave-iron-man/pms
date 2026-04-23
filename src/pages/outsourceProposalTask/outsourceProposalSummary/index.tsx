import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BaseButton, BaseTabs } from '@/uiComponents';
import request, { apiMap } from '@/server';
import Table from '@/components/table';
import { useLoading } from '@/hooks';
import { columns } from './data';

const Index = () => {
    const [activeKey, setActiveKey] = useState<string>('1');
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    // 待提交列表
    const getReviewList = useCallback(async () => {
        try {
            const res = await request.post(apiMap.outsourceProposalSumList, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.o_proposaltask.id,
                        ...item.o_proposaltask,
                        name_cn: item.m_contract.name_cn,
                        product_name: item.m_project.name_cn,
                        productline_name: item.m_productline.productline_name,
                        outsource_unit: item.m_outsource.outsource_unit,
                        operate_user_name: item.pl_operaterecord.operate_user_name,
                        remark: item.p_cancelverification?.remark,
                        operate_time: item.pl_operaterecord.operate_time,
                    };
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
            const { status, data } = await request.post(apiMap.exportOutsourceProposalSumList, {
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
        setRequestParams({});
        setSelectedRowKeys([]);
        setPagesObj({
            page: 1,
            size: 100,
        });
    }, []);

    const onSelectChange = useCallback((selectedRowKeys: any) => {
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const tabItems = [
        {
            key: '1',
            label: '委外开题汇总',
            children: (
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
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
                />
            ),
        },
    ];

    useEffect(() => {
        withLoading(getReviewList());
    }, [pagesObj, requestParams]);

    return (
        <div className="global-container">
            <BaseTabs activeKey={activeKey} onChange={tabChange} items={tabItems} />
        </div>
    );
};

export default Index;
