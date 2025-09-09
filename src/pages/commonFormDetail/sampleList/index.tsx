import React, { Fragment, useEffect, useState } from 'react';
import { Table, Input, Form, message } from 'antd';
import dayjs from 'dayjs';
import BaseTable from '@/components/table';
import { BaseTabs, BaseModal, BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import ExcelModal from '@/components/baseUniver/excelModal';
import { sampleNameRe } from '@/utils/regular';
import request, { apiMap } from '@/server';
import { downloadChange } from '@/utils/request';
import {
    getColumns,
    getMixedVerificate,
    mixedColumns,
    marginStyle,
    fieldsMap,
    getExportButton,
    getAddDeleteButton,
    getMixedDisassemblyButton,
    getMixedTable,
} from './data';

interface MixedSampleTableProps {
    id: string;
    type: string;
    proposal_type: number;
    disabled: boolean;
    isRedo?: boolean;
    selectedRowKeys?: React.Key[];
    selectedRows?: ObjType[];
    requestParams?: ObjType;
    setMixInfo?: (value: ObjType[]) => void;
    list: () => void;
}
// 混样
const MixedSampleTable = ({
    id,
    type,
    isRedo,
    proposal_type,
    selectedRows = [],
    disabled,
    setMixInfo,
    list,
}: MixedSampleTableProps) => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);

    const getProposalInfo = async () => {
        const { data, status, msg } = await request.post(apiMap.getProposalInfo, {
            id,
        });
        if (status.value === 200) {
            setMixInfo?.(data.mixInfo);
        } else {
            message.error(msg);
        }
    };

    // 混样
    const mixProposalSample = async (value: ObjType) => {
        const detail: ObjType = { task_id: id };
        const data = getColumns({ type, proposal_type });
        data.forEach((item: ObjType) => {
            detail[item.dataIndex] = value[item.dataIndex];
        });
        const mixList = selectedRows.map((item) => ({ parent_id: item.id }));
        const { status, msg } = await request.post(apiMap.mixProposalSample, {
            mixList,
            detail,
        });
        if (status.value === 200) {
            list();
            getProposalInfo();
            setOpen(false);
        } else {
            message.error(msg);
        }
    };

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
            const data = getMixedVerificate({ type, proposal_type, isRedo });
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
            let obj = selectedRows[0];
            selectedRows.slice(1).forEach((item) => {
                if (obj.storage_code !== item.storage_code) {
                    obj.storage_code = '';
                }
                if (type === 'projectProposal' || (type === 'proposalAgency' && !isRedo)) {
                    // 项目开题-高通量
                    if (proposal_type === 2) {
                        if (obj.sample_source !== item.sample_source) {
                            obj.sample_source = '';
                        }
                    }

                    // 项目开题-蛋白代谢、基因工程
                    if (proposal_type === 1 || proposal_type === 6) {
                        if (obj.sample_type !== item.sample_type) {
                            obj.sample_type = '';
                        }
                    }

                    // 项目开题-高通量、蛋白代谢、基因工程、仅测序
                    if (proposal_type !== 4) {
                        if (
                            obj.is_risk === -1 ||
                            obj.detection_level === '不合格' ||
                            item.detection_level === '不合格'
                        ) {
                            obj.is_risk = -1;
                        } else {
                            obj.is_risk = 1;
                        }

                        if (item.detection_level === '不合格' || obj.detection_level === '不合格') {
                            obj.detection_level = '不合格';
                        }
                    }
                } else if (type === 'proposalAgency') {
                    if (obj.sample_source !== item.sample_source) {
                        obj.sample_source = '';
                    }

                    if (item.detection_level === '不合格' || obj.detection_level === '不合格') {
                        obj.detection_level = '不合格';
                    }
                }
            });

            const isProposalAgency = isRedo || type === 'proposalAgency';
            const projectProposal2 = type === 'projectProposal' && proposal_type === 2;
            const proposalAgencyNew2 = !isRedo && type === 'proposalAgency' && proposal_type === 2;
            const projectProposalNot4 = type === 'projectProposal' && proposal_type !== 4;
            const proposalAgencyNewNot4 = !isRedo && type === 'proposalAgency' && proposal_type !== 4;

            // 项目开题-高通量
            // 开题待办-重生产-高通量、蛋白代谢、基因工程
            // 开题待办-新建-高通量
            if (projectProposal2 || proposalAgencyNew2 || isProposalAgency) {
                obj.barcode = '';
                obj.board_code = '';
                obj.board_position = '';
                obj.amp_time = '';
            }

            // 项目开题-高通量、蛋白代谢、基因工程、仅测序
            // 开题待办-重生产-高通量、蛋白代谢、基因工程
            // 开题待办-新建-高通量、蛋白代谢、基因工程、仅测序
            if (projectProposalNot4 || proposalAgencyNewNot4 || isProposalAgency) {
                const time = dayjs().format('YYYY-MM-DD HH:mm:ss');
                obj.detection_time = time;
            }

            obj.remark = '';
            obj.psn_code = '';
            obj.name_cn = value.sample_name;
            mixProposalSample(obj);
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
const AddSampleTable = ({ id, type, proposal_type, disabled, list }: MixedSampleTableProps) => {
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

    useEffect(() => {
        setRequestParams({
            o_proposaldetail: {
                task_id: {
                    value: id,
                    is_null: -1,
                    is_precision: 1,
                },
                psn_code: {
                    order_type: 'ASC',
                },
            },
        });
    }, [id]);

    useEffect(() => {
        open && getDeleteProposalSampleList();
    }, [open, pagesObj, requestParams]);

    // 获取已经删除的开题样本信息
    const getDeleteProposalSampleList = async () => {
        const { data, status, msg } = await request.post(apiMap.getDeleteProposalSampleList, {
            page: pagesObj.page,
            size: pagesObj.size,
            data_params: requestParams,
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                arr.push(item.o_proposaldetail);
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setSelectedRowKeys([]);
        setDataSource(arr);
        setListData(data);
    };

    // 添加样本
    const addProposalSample = async () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择要操作的数据！');
            return;
        }
        const { status, msg } = await request.post(apiMap.addProposalSample, {
            id,
            detailIds: selectedRowKeys,
        });
        if (status.value === 200) {
            list();
            handleCancel();
        } else {
            message.error(msg);
        }
    };

    // 复选框事件
    const onSelectChange = (selectedRowKeys: React.Key[]) => {
        setSelectedRowKeys(selectedRowKeys);
    };

    const handleCancel = () => {
        setOpen(false);
        setSelectedRowKeys([]);
        setPagesObj({ page: 1, size: 100 });
        setRequestParams({
            o_proposaldetail: {
                psn_code: {
                    order_type: 'ASC',
                },
            },
        });
    };

    return (
        <Fragment>
            <BaseButton
                type="success"
                icon="icon-add_samples"
                style={marginStyle}
                disabled={disabled}
                onClick={() => setOpen(true)}
            >
                添加样本
            </BaseButton>
            <BaseModal width={1200} title="添加样本操作" open={open} onCancel={handleCancel} onOk={addProposalSample}>
                <BaseTable
                    columns={getColumns({ type, proposal_type })}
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
                    onRefresh={getDeleteProposalSampleList}
                />
            </BaseModal>
        </Fragment>
    );
};

const SampleButton = ({
    id,
    type,
    isRedo,
    proposal_type,
    disabled,
    selectedRows = [],
    selectedRowKeys,
    requestParams,
    setMixInfo,
    list,
}: MixedSampleTableProps) => {
    const [open, setOpen] = useState<boolean>(false);
    // 批量导入
    const importProposalSample = async (detailList: ObjType[]) => {
        const { status, msg } = await request.post(apiMap.importProposalSample, {
            id,
            detailList,
        });
        if (status.value === 200) {
            list();
        } else {
            message.error(msg);
        }
    };
    // 删除
    const deleteProposalSample = async () => {
        const { status, msg } = await request.post(apiMap.deleteProposalSample, {
            id,
            detailIds: selectedRowKeys,
        });
        if (status.value === 200) {
            list();
            getProposalInfo();
        } else {
            message.error(msg);
        }
    };
    const getProposalInfo = async () => {
        const { data, status, msg } = await request.post(apiMap.getProposalInfo, {
            id,
        });
        if (status.value === 200) {
            setMixInfo?.(data.mixInfo);
        } else {
            message.error(msg);
        }
    };

    // 拆样接口
    const disMixProposalSample = async () => {
        const { status, msg } = await request.post(apiMap.disMixProposalSample, {
            detailIds: selectedRowKeys,
        });
        if (status.value === 200) {
            list();
        } else {
            message.error(msg);
        }
    };

    const showChange = () => {
        const columns = getColumns({ type, proposal_type });
        if (!columns.length) {
            message.warning('必须配置列信息');
            return;
        }
        setOpen(true);
    };

    // 拆样事件
    const disassemblyChange = () => {
        if (!selectedRows.length) {
            message.warning('请至少选择一条数据!');
            return true;
        } else if (selectedRows.some((item) => item.psn_code.includes('S') || item.psn_code.includes('_'))) {
            message.warning('衍生样本不可二次拆样，请重新选择！');
            return true;
        }
    };
    return (
        <Fragment>
            {getExportButton(type) && (
                <BaseButton
                    type="cancel"
                    icon="icon-bulk_import"
                    disabled={disabled}
                    style={{ marginRight: 16 }}
                    onClick={showChange}
                >
                    批量导入
                </BaseButton>
            )}
            {getAddDeleteButton(type) && (
                <Fragment>
                    <AddSampleTable id={id} type={type} proposal_type={proposal_type} disabled={disabled} list={list} />
                    <ButtonRemarkModal
                        text="删除样本"
                        type="danger"
                        icon="icon-delete"
                        title="删除样本操作"
                        selectedRowKeys={selectedRowKeys}
                        disabled={disabled}
                        list={deleteProposalSample}
                    />
                </Fragment>
            )}
            {getMixedDisassemblyButton(type) && (
                <Fragment>
                    <MixedSampleTable
                        id={id}
                        type={type}
                        isRedo={isRedo}
                        proposal_type={proposal_type}
                        disabled={disabled}
                        selectedRows={selectedRows}
                        setMixInfo={setMixInfo}
                        list={list}
                    />
                    <ButtonRemarkModal
                        disabled={disabled}
                        text="拆样"
                        type="warning"
                        icon="icon-divider_style"
                        title="拆样本操作"
                        content={`确定要对选择的${selectedRowKeys?.length}个样本进行拆样操作吗？`}
                        isRemark={false}
                        list={disMixProposalSample}
                        customValidator={disassemblyChange}
                    />
                </Fragment>
            )}
            {open ? (
                <ExcelModal
                    open={open}
                    setOpen={setOpen}
                    columns={getColumns({ type, proposal_type })}
                    disabled={disabled}
                    fieldsMap={fieldsMap}
                    requestParams={{ data_params: requestParams }}
                    url={apiMap.getProposalSampleList}
                    list={importProposalSample}
                />
            ) : null}
        </Fragment>
    );
};
// 混样关系表
const MixedSampleRelationTable = ({ mixInfo }: ObjType) => {
    if (!mixInfo?.length) return;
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
            <Table bordered rowKey="psn_code" columns={mixedColumns} dataSource={mixInfo} pagination={false} />
        </Fragment>
    );
};

interface Props {
    id: string;
    type: string;
    disabled: boolean;
    isRedo: boolean;
    mixInfo: ObjType[];
    proposal_type: number;
    setMixInfo: (value: ObjType[]) => void;
    setSampleData: (value: ObjType) => void;
}
const Index = ({ id, type, disabled, isRedo, mixInfo, proposal_type, setMixInfo, setSampleData }: Props) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [selectedRows, setSelectedRows] = useState<Record<string, any>[]>([]);
    const [dataSource, setDataSource] = useState<any>([]);
    const [listData, setListData] = useState<TableListType>();
    const [pagesObj, setPagesObj] = useState<any>({
        page: 1,
        size: 100000,
    });
    const [requestParams, setRequestParams] = useState<ObjType>({});

    useEffect(() => {
        setRequestParams({
            o_proposaldetail: {
                task_id: {
                    value: id,
                    is_null: -1,
                    is_precision: 1,
                },
                psn_code: {
                    order_type: 'ASC',
                },
            },
        });
    }, [id]);

    useEffect(() => {
        if (id && id === requestParams.o_proposaldetail.task_id.value) {
            getProposalSampleList();
        }
    }, [pagesObj, requestParams]);

    // 开题单样本信息列表
    const getProposalSampleList = async () => {
        setLoading(true);
        const { data, status, msg } = await request.post(apiMap.getProposalSampleList, {
            page: pagesObj.page,
            page_size: pagesObj.size,
            data_params: requestParams,
        });
        const arr: ObjType[] = [];
        if (status.value === 200) {
            data.result.forEach((item: ObjType) => {
                arr.push(item.o_proposaldetail);
            });
        } else {
            message.error(msg);
        }
        setLoading(false);
        setSelectedRows([]);
        setSelectedRowKeys([]);
        setDataSource(arr);
        setListData(data);
        setSampleData({
            data: data?.result || [],
            total: data?.total || 0,
        });
    };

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
                                columns={getColumns({ type, proposal_type, isRedo })}
                                dataSource={dataSource}
                                requestParams={requestParams}
                                setRequestParams={setRequestParams}
                                setPagesObj={setPagesObj}
                                scroll={{ x: 1800, y: 600 }}
                                rowSelection={{
                                    selectedRowKeys: selectedRowKeys,
                                    onChange: onSelectChange,
                                }}
                                pagination={false}
                                onRefresh={getProposalSampleList}
                                onDownload={downloadChange({
                                    api: apiMap.getProposalSampleListExport,
                                    databaseTable: 'o_proposaldetail',
                                    ids: selectedRowKeys,
                                    pagination: pagesObj,
                                    requestParams,
                                })}
                            >
                                <SampleButton
                                    id={id}
                                    type={type}
                                    isRedo={isRedo}
                                    setMixInfo={setMixInfo}
                                    requestParams={requestParams}
                                    disabled={disabled}
                                    proposal_type={proposal_type}
                                    selectedRowKeys={selectedRowKeys}
                                    selectedRows={selectedRows}
                                    list={getProposalSampleList}
                                />
                            </BaseTable>
                            {getMixedTable({ type, proposal_type, isRedo }) && (
                                <MixedSampleRelationTable mixInfo={mixInfo} />
                            )}
                        </Fragment>
                    ),
                },
            ]}
        />
    );
};

export default Index;
