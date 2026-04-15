import React, { useCallback, useEffect, useState } from 'react';
import { message } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import Table from '@/components/table';
import request, { apiMap } from '@/server';
import { handleRequestParams } from '@/utils/tools';
import { columns, aliasMap } from './data';

interface IProps {
    ids: React.Key[];
    list: () => void;
}

const Index: React.FC<IProps> = ({ ids, list }) => {
    const [open, setOpen] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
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

    useEffect(() => {
        open && projectPage();
    }, [open]);

    // 获取子项目列表
    const projectPage = async () => {
        const { data, status, msg } = await request.post(apiMap.projectPage, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: handleRequestParams(requestParams, aliasMap),
        });
        let arr: ObjType[] = [];
        if (status.value === 200) {
            arr = data.result.map((item: ObjType) => {
                return {
                    id: item.m_project.id,
                    project_code: item.m_project.contract_code,
                    contract_code: item.m_project.contract_code,
                    name_cn: item.m_project.name_cn,
                    contract_name: item.m_contract.contract_name,
                    customer_name: item.m_customer.name_cn,
                    project_price: item.m_project.project_price,
                };
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setDataSource(arr);
        setListData(data);
        setSelectedRowKeys([]);
        setSelectedRows([]);
    };

    // 更改挂链项目接口
    const changeProject = async () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择要操作的数据！');
            return;
        }
        const { status, msg } = await request.post(apiMap.changeProject, {
            id: ids[0],
            contract_code: selectedRows[0].contract_code,
            project_code: selectedRows[0].project_code,
        });
        if (status.value === 200) {
            message.success('更改挂链项目成功！');
            list();
            setOpen(false);
        } else {
            message.error(msg);
        }
    };

    // 勾选事件
    const onSelectChange = useCallback((selectedRowKeys: any, selectedRowDatas: ObjType[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRowDatas);
    }, []);

    // 打开弹框
    const openChange = () => {
        if (!ids.length) {
            message.warning(`请至少选择一条数据！`);
            return;
        }
        // else if (ids.length > 1) {
        //     message.warning(`只能对单条数据进行操作,请重新选择！`);
        //     return;
        // }

        setOpen(true);
    };

    // 关闭弹框
    const handleClose = () => {
        setOpen(false);
        setPagesObj({ page: 1, size: 100 });
        setRequestParams({
            m_project: {
                insert_time: {
                    order_type: 'DESC',
                },
            },
        });
    };

    return (
        <>
            <BaseButton type="warning" icon={'icon-link'} onClick={openChange} style={{ marginRight: 16 }}>
                更改挂链项目
            </BaseButton>

            <BaseModal
                open={open}
                width={1200}
                onCancel={handleClose}
                title={'子项目列表'}
                titleIcon={'icon-link'}
                onOk={changeProject}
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
                    onRefresh={projectPage}
                />
            </BaseModal>
        </>
    );
};

export default Index;
