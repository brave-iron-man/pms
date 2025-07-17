import React, { useEffect, useState } from 'react';
import { Form, Row, Col, Input, Table, message, InputNumber } from 'antd';
import { BaseButton } from '@/uiComponents';
import HeaderDetial from '@/components/headerDetail';
import Collapse from '@/components/collapse';
import FilesUpload from '@/components/filesUpload';
import Button from './button';
import request, { apiMap } from '@/server';
import { getType } from './tool';
import { contractColumns, writeOffColumns, proposalColumns } from './data';
const marginBottom = { marginBottom: 24 };

interface Props {
    type: string; // 从哪个列表进入的类型
    title: string; // 详情标题
    activeKey: string;
    id?: string; // 申请单id
    contract_id?: string; // 合同订单id
    contract_code: string; // 合同号
    isAdvance?: boolean; // false-启用，true-提前启用
    list?: () => void; // 列表接口
}
const Index = (props: Props) => {
    const [form] = Form.useForm();
    const [rest, setRest] = useState<Record<string, any>>({});
    const [data, setData] = useState<Record<string, any>>({ contractInfo: [], invoiceInfo: [], proposalTaskInfo: [] });

    useEffect(() => {
        // 从增值数据和增值启用申请-待提交进来才可以调用该接口
        if (props.type === 'data' || (props.type === 'apply' && props.activeKey === '-1')) {
            getContractData();
        }
    }, [props]);

    useEffect(() => {
        // 非增值数据进入调取接口
        if (props.type !== 'data') {
            addValueApplyDetail();
        }
    }, [props]);

    useEffect(() => {
        if (props.type === 'data') {
            const { id, contract_code, type, activeKey, isAdvance } = props;
            // setRest({
            //     id,
            //     contract_code,
            //     ...getType({
            //         type,
            //         activeKey,
            //         isAdvance,
            //     }),
            // });
            // form.setFieldsValue({
            //     fileInfo: [],
            //     reason: '',
            //     flow_no: '',
            //     sale_man: '',
            //     increment_ratio: ,
            //     increment_amount: incrementInfo.increment_amount,
            //     insert_username: incrementInfo.insert_username,
            // });
        }
    }, [props]);

    // 获取最新合同、发票、开题数据
    const getContractData = async () => {
        const { data, status, msg } = await request.post(apiMap.getContractData, {
            ids: [props.contract_id],
        });
        if (status.value === 200) {
            setData(data);
        } else {
            message.error(msg);
        }
    };

    // 获取保存的申请单信息
    const addValueApplyDetail = async () => {
        const { data, status, msg } = await request.get(apiMap.addValueApplyDetail + props.id);
        if (status.value === 200) {
            const { fileInfo, incrementInfo, snapshotInfo } = data;
            setRest({
                id: incrementInfo.id,
                type: incrementInfo.type,
                sub_type: incrementInfo.sub_type,
                contract_code: incrementInfo.contract_code,
            });
            form.setFieldsValue({
                fileInfo,
                reason: incrementInfo.reason,
                flow_no: incrementInfo.flow_no,
                sale_man: incrementInfo.sale_man,
                increment_ratio: incrementInfo.increment_ratio,
                increment_amount: incrementInfo.increment_amount,
                insert_username: incrementInfo.insert_username,
            });
            if (!(props.type === 'apply' && props.activeKey === '-1')) {
                setData(JSON.parse(snapshotInfo.snapshot_info));
            }
        } else {
            message.error(msg);
        }
    };

    return (
        <div className="detail-container">
            <HeaderDetial title={props.title}>
                <Button form={form} {...props} snapshotInfo={data} />
            </HeaderDetial>
            <Collapse
                defaultActiveKey={['1', '2', '3', '4']}
                items={[
                    {
                        key: '1',
                        label: '申请内容',
                        children: (
                            <Form form={form} wrapperCol={{ span: 22 }} layout="vertical">
                                <Row>
                                    <Col span={6}>
                                        <Form.Item label="申请单号" name="flow_no">
                                            <Input placeholder="请输入申请单号" disabled />
                                        </Form.Item>
                                    </Col>
                                    <Col span={6}>
                                        <Form.Item label="申请人员" name="insert_username">
                                            <Input placeholder="请输入申请人员" disabled />
                                        </Form.Item>
                                    </Col>
                                    <Col span={6}>
                                        <Form.Item label="所属部门" name="part">
                                            <Input placeholder="请输入所属部门" disabled />
                                        </Form.Item>
                                    </Col>
                                    <Col span={6}>
                                        <Form.Item label="合同所属销售" name="sale_man">
                                            <Input placeholder="请输入合同所属销售" disabled />
                                        </Form.Item>
                                    </Col>
                                    <Col span={6}>
                                        <Form.Item
                                            label="申请增值启用比例"
                                            name="increment_ratio"
                                            rules={[{ required: true, message: '请输入申请增值启用比例' }]}
                                        >
                                            <InputNumber
                                                min={0}
                                                step={0.01}
                                                style={{ width: '100%' }}
                                                addonAfter="%"
                                                placeholder="请输入申请增值启用比例"
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col span={6}>
                                        <Form.Item
                                            label="申请增值启用金额 "
                                            name="increment_amount"
                                            rules={[{ required: true, message: '申请增值启用金额' }]}
                                        >
                                            <InputNumber
                                                min={0}
                                                step={0.01}
                                                style={{ width: '100%' }}
                                                placeholder="请输入申请增值启用金额"
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col span={24}>
                                        <Form.Item
                                            label="申请原因 "
                                            name="reason"
                                            style={{ width: '100%' }}
                                            rules={[{ required: true, message: '请输入申请原因' }]}
                                        >
                                            <Input.TextArea placeholder="请输入申请原因" />
                                        </Form.Item>
                                    </Col>
                                    <Col span={24}>
                                        <Form.Item
                                            label="附件"
                                            name="fileInfo"
                                            valuePropName="items"
                                            style={{ width: '100%' }}
                                        >
                                            <FilesUpload path="pms.contract.increment" />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </Form>
                        ),
                        style: marginBottom,
                    },
                    {
                        key: '2',
                        label: '合同列表',
                        children: (
                            <Table
                                columns={contractColumns}
                                dataSource={data.contractInfo}
                                pagination={false}
                                scroll={{ x: 2200, y: 500 }}
                            />
                        ),
                        style: marginBottom,
                    },
                    {
                        key: '3',
                        label: '发票核销列表',
                        children: (
                            <Table
                                columns={writeOffColumns}
                                dataSource={data.invoiceInfo}
                                pagination={false}
                                scroll={{ x: 1800, y: 500 }}
                            />
                        ),
                        style: marginBottom,
                    },
                    {
                        key: '4',
                        label: '合同开题列表',
                        children: (
                            <Table
                                columns={proposalColumns}
                                dataSource={data.proposalTaskInfo}
                                pagination={false}
                                scroll={{ x: 1800, y: 500 }}
                            />
                        ),
                    },
                ]}
            />
        </div>
    );
};
export default Index;
