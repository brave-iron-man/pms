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
    const [requestParams, setRequestParams] = useState<ObjType>({});

    const openModal = () => {
        if (!ids.length) {
            message.warning(`请至少选择一条数据！`);
            return;
        }

        if (ids.length > 1) {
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
            const res = await request.post(apiMap.outsourceProjectProposalList + '0', {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params: requestParams,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.o_ordertask.id,
                        storage_code: item.l_sampleorder.storage_code,
                        contract_code: item.m_contract.contract_code,
                        name_cn: item.m_contract.name_cn,
                        project_code: item.l_sampleorder.project_code,
                        customer_name: item.l_sampleorder.customer_name,
                        sale_name: item.l_sampleorder.sale_name,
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
            const { status } = await request.post(apiMap.copyOutsourceOrder, {
                ids: ids,
                datas: {},
            });
            if (status.value === 200) {
                message.success('复制成功！');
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
        setRequestParams({});
    };

    useEffect(() => {
        if (open) {
            getList();
        }
    }, [open]);

    return (
        <>
            <BaseButton type="cancel" icon={'icon-order_form1'} onClick={openModal} style={{ marginRight: '10px' }}>
                复制订单
            </BaseButton>

            <BaseModal
                open={open}
                width={1200}
                onCancel={() => setOpen(false)}
                title={'订单列表'}
                titleIcon={'icon-order_form1'}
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
                    scroll={{ y: screen.availHeight - 480 }}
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
