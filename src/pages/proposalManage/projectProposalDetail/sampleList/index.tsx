import React, { Fragment, useState } from 'react';
import { Table, Input, Form, message } from 'antd';
import dayjs from 'dayjs';
import BaseTable from '@/components/table';
import { BaseTabs, BaseModal, BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import { sampleNameRe } from '@/utils/regular';
import { columnsMap, mixedColumns, marginStyle, mixedVerification } from './data';

interface MixedSampleTableProps {
    state: number;
    disabled: boolean;
    selectedRowKeys?: React.Key[];
    selectedRows?: ObjType[];
    list: () => void;
}
// 混样
const MixedSampleTable = ({ state, selectedRows = [], disabled, list }: MixedSampleTableProps) => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);

    const mixedChange = () => {
        if (selectedRows.length < 2) {
            message.warning('请至少选择两条数据!');
            return;
        } else if (selectedRows.some((item) => item.psn_code.includes('S') || item.psn_code.includes('_'))) {
            message.warning('衍生样本不可混样，请重新选择!');
            return true;
        } else {
            const obj = selectedRows[0];
            const arr = selectedRows.slice(1);
            const data = mixedVerification[state];
            for (let i = 0; i < arr.length; i++) {
                for (let j = 0; j < data.fields.length; j++) {
                    if (obj[data.fields[j]] !== arr[i][data.fields[j]]) {
                        message.warning(data.tooltips[data.fields[j]]);
                        return;
                    }
                }
            }
        }
        setOpen(true);
    };

    const generateMixed = () => {
        form.validateFields().then((value) => {
            const obj = selectedRows[0];
            const arr = selectedRows.slice(1);
            arr.forEach((item) => {
                if (obj.storage_code !== item.storage_code) {
                    obj.storage_code = '';
                }
                if (state === 0) {
                    if (obj.sample_source !== item.sample_source) {
                        obj.sample_source = '';
                    }
                }

                if (state === 1 || state === 2) {
                    if (obj.sample_type !== item.sample_type) {
                        obj.sample_type = '';
                    }
                }

                if (state === 3) {
                    obj.is_risk = item.qc_result === '合格' ? '否' : '是';
                }

                if (state !== 4) {
                    if (item.qc_result === '不合格' || obj.qc_result === '不合格') {
                        obj.qc_result = '不合格';
                    }
                }
            });

            if (state === 0) {
                obj.barcode = '';
                obj.board_code = '';
                obj.board_position = '';
                obj.amp_finish_time = '';
            }

            if (state !== 4) {
                const time = dayjs().format('YYYY-MM-DD HH:mm:ss');
                obj.qc_finish_time = time;
            }

            obj.psn_code = '';
            obj.remark = '';
            obj.name_cn = value;
        });
    };

    return (
        <Fragment>
            <BaseButton type="cancel" icon="icon-mixture" style={marginStyle} disabled={disabled} onClick={mixedChange}>
                混样
            </BaseButton>
            <BaseModal title="添加样本操作" open={open} footer={null} onCancel={() => setOpen(false)}>
                <Form form={form} colon={false} clearOnDestroy={true} style={{ marginTop: 24, marginBottom: 24 }}>
                    <Form.Item
                        label="样本名称"
                        name="sample_name"
                        style={{ width: '100%' }}
                        rules={[
                            {
                                required: true,
                                validator: (rule: any, value: string) => {
                                    if (!value) {
                                        return Promise.reject('请输入样本名称');
                                    } else if (!sampleNameRe.test(value)) {
                                        return Promise.reject('请输入正确的样本名称');
                                    }
                                    return Promise.resolve();
                                },
                            },
                        ]}
                        tooltip={
                            <Fragment>
                                <div>样品名称命名规则：</div>
                                <div>1、总字符长度不超过12个；</div>
                                <div>2、只包含字母、数字和下划线且只能以字母开头，不能以下划线结尾；</div>
                            </Fragment>
                        }
                    >
                        <Input.Search enterButton="生成" placeholder="请输入样本名称" onSearch={generateMixed} />
                    </Form.Item>
                </Form>
            </BaseModal>
        </Fragment>
    );
};

// 添加样本
const AddSampleTable = ({ state, disabled, list }: MixedSampleTableProps) => {
    const [open, setOpen] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    const addChange = () => {
        //  if (!selectedRowKeys.length) {
        //     message.warning('请选择要操作的数据！');
        //     return;
        // }
        setOpen(true);
    };

    const handleOk = () => {
        setOpen(false);
    };
    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
    };

    return (
        <Fragment>
            <BaseButton
                type="success"
                icon="icon-add_samples"
                style={marginStyle}
                disabled={disabled}
                onClick={addChange}
            >
                添加样本
            </BaseButton>
            <BaseModal width={1200} title="添加样本操作" open={open} onCancel={() => setOpen(false)} onOk={handleOk}>
                <BaseTable
                    columns={columnsMap[state]}
                    loading={loading}
                    listData={listData}
                    pageSize={pagesObj}
                    dataSource={dataSource}
                    requestParams={requestParams}
                    setRequestParams={setRequestParams}
                    setPagesObj={setPagesObj}
                    scroll={{ x: 1800, y: 600 }}
                    rowSelection={{
                        selectedRowKeys: selectedRowKeys,
                        onChange: onSelectChange,
                    }}
                    // onRefresh={applyPage}
                    // onDownload={downloadChange({
                    //     api: apiMap.applyPageExport,
                    //     databaseTable: 'p_increment',
                    //     ids: selectedRowKeys,
                    //     pagination: pagesObj,
                    //     requestParams: handleRequestParams(requestParams, fieldsMap),
                    // })}
                />
            </BaseModal>
        </Fragment>
    );
};

const SampleButton = ({ state, disabled, selectedRows = [], selectedRowKeys, list }: MixedSampleTableProps) => {
    // 拆样
    const disassemblyChange = () => {
        if (!selectedRows.length) {
            message.warning('请至少选择一条数据!');
            return true;
        } else if (selectedRows.some((item) => item.psn_code.includes('S') || item.psn_code.includes('_'))) {
            message.warning('衍生样本不可一次拆样，请重新选择!');
            return true;
        }
    };
    return (
        <Fragment>
            <BaseButton type="cancel" icon="icon-bulk_import" style={marginStyle} disabled={disabled}>
                批量导出
            </BaseButton>
            <AddSampleTable disabled={disabled} list={list} state={state} />
            <ButtonRemarkModal
                text="删除样本"
                type="danger"
                icon="icon-delete"
                title="删除样本操作"
                selectedRowKeys={selectedRowKeys}
                disabled={disabled}
                list={list}
            />
            <MixedSampleTable disabled={disabled} state={state} selectedRows={selectedRows} list={list} />
            <ButtonRemarkModal
                disabled={disabled}
                text="拆样"
                type="warning"
                icon="icon-divider_style"
                title="拆样本操作"
                content="确定要对选择的xx个样本进行拆样操作吗？"
                isRemark={false}
                list={list}
                customValidator={disassemblyChange}
            />
        </Fragment>
    );
};
// 混样关系表
const MixedSampleRelationTable = () => {
    return (
        <Fragment>
            <div
                style={{
                    marginTop: 24,
                    marginBottom: 12,
                    color: 'rgba(0, 0, 0, .6)',
                    fontFamily: 'PingFangSC-Regular',
                }}
            >
                混样关系表
            </div>
            <Table
                bordered
                style={{ width: 500, background: '#fff' }}
                columns={mixedColumns}
                dataSource={[]}
                pagination={false}
            />
        </Fragment>
    );
};

interface Props {
    disabled: boolean;
    state: number;
}
const Index = ({ disabled, state }: Props) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[], selectedRows: Record<string, any>[]) => {
        setSelectedRowKeys(selectedRowKeys);
        setSelectedRows(selectedRows);
    };

    return (
        <BaseTabs
            defaultActiveKey="1"
            items={[
                {
                    key: '1',
                    label: '此单样本',
                    children: (
                        <Fragment>
                            <BaseTable
                                style={{ marginTop: '20px' }}
                                loading={loading}
                                listData={listData}
                                pageSize={pagesObj}
                                columns={columnsMap[state]}
                                dataSource={dataSource}
                                requestParams={requestParams}
                                setRequestParams={setRequestParams}
                                setPagesObj={setPagesObj}
                                scroll={{ x: 1800, y: 600 }}
                                rowSelection={{
                                    selectedRowKeys: selectedRowKeys,
                                    onChange: onSelectChange,
                                }}
                                // onRefresh={applyPage}
                                // onDownload={downloadChange({
                                //     api: apiMap.applyPageExport,
                                //     databaseTable: 'p_increment',
                                //     ids: selectedRowKeys,
                                //     pagination: pagesObj,
                                //     requestParams: handleRequestParams(requestParams, fieldsMap),
                                // })}
                            >
                                <SampleButton
                                    state={state}
                                    disabled={disabled}
                                    selectedRowKeys={selectedRowKeys}
                                    selectedRows={selectedRows}
                                    list={() => {}}
                                />
                            </BaseTable>
                            <MixedSampleRelationTable />
                        </Fragment>
                    ),
                },
            ]}
        />
    );
};

export default Index;
