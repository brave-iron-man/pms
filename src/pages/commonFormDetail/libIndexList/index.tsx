import React, { Fragment, useEffect, useState } from 'react';
import { message } from 'antd';
import BaseTable from '@/components/table';
import ExcelModal from './excelModal';
import request, { apiMap } from '@/server';
import { columns } from './data';

interface Props {
    id: string;
    disabled: boolean;
    ordertaskIds?: any;
}

const Index = ({ id, disabled, ordertaskIds }: Props) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 20,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    useEffect(() => {
        getLibIndexDetail();
    }, [ordertaskIds, requestParams, pagesObj]);

    // 开题单-子文库index信息列表
    const getLibIndexDetail = async () => {
        setLoading(true);

        const obj = requestParams['libIndex'];
        let sort_param: any = [];
        let search_param: any = {};

        obj !== undefined &&
            obj !== null &&
            Object.keys(obj).forEach((key: string) => {
                const item = obj[key];
                if (!!item) {
                    const { value, order_type } = item;
                    order_type !== undefined &&
                        (sort_param = [
                            {
                                column: key,
                                asc: order_type === 'DESC' ? false : true,
                            },
                        ]);
                    value !== undefined && (search_param[key] = value);
                }
            });

        sort_param.push({
            column: 'id',
            asc: true,
        });

        const { data, status, msg } = await request.post(apiMap.getLibIndexDetail, {
            ordertask_ids: ordertaskIds,
            sort_param: sort_param,
            ...search_param,
            page_param: {
                pageNum: Object.keys(search_param).length === 0 ? pagesObj.page : 1,
                pageSize: pagesObj.size,
            },
        });

        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.list.forEach((node: any) => arr.push(node));
            setPagesObj({
                page: data.pageNum,
                size: data.pageSize,
            });
            setListData({ total_size: data.total } as any);
        } else {
            message.error(msg);
        }
        setLoading(false);

        setSelectedRows([]);
        setSelectedRowKeys([]);
        setDataSource(arr);
    };

    const downloadChange = () => {
        return async () => {
            try {
                const obj = requestParams['libIndex'];
                let sort_param: any = [];
                let search_param: any = {};

                obj !== undefined &&
                    obj !== null &&
                    Object.keys(obj).forEach((key: string) => {
                        const item = obj[key];
                        if (!!item) {
                            const { value, order_type } = item;
                            order_type !== undefined &&
                                (sort_param = [
                                    {
                                        column: key,
                                        asc: order_type === 'DESC' ? false : true,
                                    },
                                ]);
                            value !== undefined && (search_param[key] = value);
                        }
                    });

                sort_param.push({
                    column: 'id',
                    asc: true,
                });

                const response: any = await request.post(
                    apiMap.libIndexDetailExport,
                    {
                        ordertask_ids: ordertaskIds,
                        ids: selectedRowKeys,
                        sort_param: sort_param,
                        ...search_param,
                        page_param: { pageNum: pagesObj.page, pageSize: pagesObj.size },
                    },
                    { responseType: 'blob' },
                );

                const randomNum = Date.now();
                const fileName = `开题子文库列表导出${randomNum}.xlsx`;
                // 创建下载链接并触发下载
                const url = window.URL.createObjectURL(response);
                const link = document.createElement('a');
                link.href = url;
                link.download = fileName;
                document.body.appendChild(link);
                link.click();

                // 清理
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);

                message.success('下载成功！');
            } catch (error: any) {
                message.error('下载失败！');
            }
        };
    };

    // 批量导入-确定
    const updateLibIndexDetail = async (detailList: ObjType[]) => {
        console.log(detailList);

        const data = detailList.map((node: any) => ({ ...node }));
        const { status, msg } = await request.post(apiMap.updateLibIndexDetail, data);
        if (status.value === 200) {
            getLibIndexDetail();
        } else {
            message.error(msg);
        }
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    };

    return (
        <Fragment>
            <BaseTable
                key={'id'}
                style={{ marginTop: '20px' }}
                loading={loading}
                listData={listData}
                columns={columns.slice(1)}
                dataSource={dataSource}
                pageSize={pagesObj}
                setPagesObj={setPagesObj}
                requestParams={requestParams}
                setRequestParams={setRequestParams}
                scroll={{ x: 900, y: 600 }}
                rowSelection={{
                    selectedRowKeys: selectedRowKeys,
                    onChange: onSelectChange,
                }}
                onRefresh={getLibIndexDetail}
                onDownload={downloadChange()}
            >
                <ExcelModal
                    id={ordertaskIds}
                    columns={columns}
                    disabled={disabled}
                    fieldsMap={{}}
                    requestParams={{ data_params: requestParams }}
                    url={apiMap.getLibIndexDetail}
                    list={updateLibIndexDetail}
                />
            </BaseTable>
        </Fragment>
    );
};

export default Index;
