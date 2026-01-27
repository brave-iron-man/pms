import React, { useCallback, useEffect, useState } from 'react';
import { message } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import Table from '@/components/table';
import { columns } from './data';
import { useLoading } from '@/hooks';
import request, { apiMap } from '@/server';
import { proposalManageStore, tabsStore } from '@/stores';

interface IProps {
    ids: string[];
    refreshList: () => void;
    resetKeys: () => void;
}

const Index: React.FC<IProps> = (props) => {
    const { ids, refreshList, resetKeys } = props;
    const { addTabKeys } = tabsStore;
    const { setProjectProposal } = proposalManageStore;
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
        setOpen(true);
    };

    const onSelectChange = useCallback((selectedRowKeys: any, selectedRows: ObjType[]) => {
        setSelectedRows(selectedRows);
        setSelectedRowKeys(selectedRowKeys);
    }, []);

    const getList = useCallback(async () => {
        const data_params = JSON.parse(JSON.stringify(requestParams));
        if (data_params?.m_contact?.contact_name) {
            data_params.m_contact.name_cn = { ...data_params.m_contact.contact_name };
            delete data_params.m_contact.contact_name;
        } else if (data_params?.m_customer?.customer_name) {
            data_params.m_customer.name_cn = { ...data_params.m_customer.customer_name };
            delete data_params.m_customer.customer_name;
        }
        try {
            const res = await request.post(apiMap.projectPage, {
                page: pagesObj.page,
                page_size: pagesObj.size,
                data_params,
            });
            const { status, data } = res;
            if (status.value === 200) {
                const dataArr = data.result.map((item: ObjType) => {
                    return {
                        id: item.m_project.id,
                        contract_code: item.m_project.contract_code,
                        project_code: item.m_project.project_code,
                        name_cn: item.m_project.name_cn,
                        contact_name: item.m_contact.name_cn,
                        customer_name: item.m_customer.name_cn,
                        project_price: item.m_project.project_price,
                    };
                });
                setDataSource(dataArr);
                setListData(data);
            }
        } catch (err) {
            console.log(err);
        }
    }, [pagesObj, requestParams]);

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

    const handleOk = () => {
        if (!selectedRows.length) {
            message.warning('请选择一条数据！');
            return;
        } else if (selectedRows.length > 1) {
            message.warning('只能选择一条数据！');
            return;
        }
        setOpen(false);
        setProjectProposal({
            list: refreshList,
            proposal_type: 7,
            web_operate_type: 0,
            project_code: selectedRows[0].project_code,
        });
        addTabKeys('projectProposalDetail');
    };

    useEffect(() => {
        if (open) {
            withLoading(getList());
        }
    }, [open, requestParams, pagesObj]);

    return (
        <>
            <BaseButton type="cancel" icon={'icon-bad_debt_submit'} onClick={openModal} style={{ marginRight: '10px' }}>
                仅收费开题
            </BaseButton>
            <BaseModal
                open={open}
                width={1200}
                onCancel={() => setOpen(false)}
                title={'子项目列表'}
                onOk={handleOk}
                afterClose={handleClose}
                titleIcon={'icon-bad_debt_submit'}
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
                    scroll={{ x: 2000, y: 'calc(100vh - 340px)' }}
                    rowSelection={{
                        type: 'radio',
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    setPagesObj={setPagesObj}
                    onRefresh={getList}
                />
            </BaseModal>
        </>
    );
};

export default Index;
