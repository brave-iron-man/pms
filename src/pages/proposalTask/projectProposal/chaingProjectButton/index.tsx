import React, { useCallback, useEffect, useState } from 'react';
import { BaseButton, BaseModal } from '@/uiComponents';
import Table from '@/components/table';
import { columns } from './data';
import { useLoading } from '@/hooks';
import request, { apiMap } from '@/server';
import { message } from 'antd';

interface IProps {
    ids: string[];
    refreshList: () => void;
    resetKeys: () => void;
}

const Index: React.FC<IProps> = (props) => {
    const { ids, refreshList, resetKeys } = props;
    const [open, setOpen] = useState<boolean>(false);
    const [loading, withLoading] = useLoading();
    const [dataSource, setDataSource] = useState<ObjType[]>([]);
    const [listData, setListData] = useState<TableListType>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [selectedRows, setSelectedRows] = useState<ObjType[]>([]);
    const [pagesObj, setPagesObj] = useState<PageSizeType>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({
        m_project: {
            insert_time: {
                order_type: 'DESC',
            },
        },
    });

    const openModal = () => {
        if (!ids.length) {
            message.warning(`请至少选择一条数据！`);
            return;
        }

        if (ids.length < 1) {
            message.warning(`只能对单条数据进行操作,请重新选择！`);
            return;
        }

        setOpen(true);
    };

    const onSelectChange = useCallback((selectedRowKeys: any, selectedRowDatas: ObjType[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRowDatas);
    }, []);

    const getList = useCallback(async () => {
        try {
            const { status, data } = await request.post(apiMap.projectPage, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });

            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item?.m_project?.id,
                        project_code: item?.m_project?.project_code,
                        contract_code: item?.m_project?.contract_code,
                        name_cn: item?.m_project?.name_cn,
                        contact_name: item?.m_contact?.name_cn,
                        customer_name: item?.m_customer?.name_cn,
                        project_price: item?.m_project?.project_price,
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams]);

    const handleOk = async () => {
        try {
            const { status } = await request.post(apiMap.changeProject, {
                id: ids[0],
                contract_code: selectedRows[0].contract_code,
                project_code: selectedRows[0].project_code,
            });
            if (status.value === 200) {
                message.success('更改挂链项目成功！');
                refreshList();
                resetKeys();
                setOpen(false);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const handleClose = () => {
        setSelectedRowKeys([]);
        setSelectedRows([]);
        setRequestParams({
            m_project: {
                insert_time: {
                    order_type: 'DESC',
                },
            },
        });
    };

    useEffect(() => {
        if (open) {
            withLoading(getList());
        }
    }, [open, requestParams, pagesObj]);

    return (
        <>
            <BaseButton type="warning" icon={'icon-link'} onClick={openModal} style={{ marginRight: '10px' }}>
                更改挂链项目
            </BaseButton>

            <BaseModal
                open={open}
                width={1200}
                onCancel={() => setOpen(false)}
                title={'子项目列表'}
                titleIcon={'icon-link'}
                onOk={handleOk}
                afterClose={handleClose}
            >
                <Table
                    style={{ marginTop: '20px' }}
                    columns={columns}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    showSetColumn={false}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    paginationPosition={'default'}
                    dataSource={dataSource}
                    scroll={{ y: 500 }}
                    rowSelection={{
                        type: 'radio',
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                />
            </BaseModal>
        </>
    );
};

export default Index;
