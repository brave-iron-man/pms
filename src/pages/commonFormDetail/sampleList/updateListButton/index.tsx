import React, { useState } from 'react';
import { Form, Input, Row, Col, Select, message, InputNumber } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';

interface IProps {
    webOperateType: number;
    proposalType: number;
    selectedKeys?: React.Key[];
    disabled?: boolean;
    refreshList?: () => void;
}

const Index: React.FC<IProps> = (props) => {
    const { webOperateType, proposalType, disabled, selectedKeys = [], refreshList } = props;
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);

    const handleClick = () => {
        if (selectedKeys?.length < 1) {
            message.warning('请选择样本');
            return;
        }
        setOpen(true);
    };

    const handleOk = async () => {
        try {
            const values = await form.validateFields();
            const { status, msg } = await request.post(apiMap.batchUpdateDetail, {
                detailIds: selectedKeys,
                proposalDetail: values,
            });
            if (status.value === 200) {
                message.success('修改成功!');
                refreshList?.();
            } else {
                message.error(msg);
            }
        } catch (err) {
            console.log(err);
        } finally {
            setOpen(false);
        }
    };

    return (
        <>
            {[0, 1].includes(webOperateType) && proposalType !== 7 && (
                <BaseButton
                    type={'cancel'}
                    icon={'icon-revamp-copy'}
                    style={{ marginRight: 16 }}
                    disabled={disabled}
                    onClick={handleClick}
                >
                    批量修改
                </BaseButton>
            )}
            <BaseModal
                title="批量修改"
                open={open}
                onCancel={() => setOpen(false)}
                onOk={handleOk}
                afterClose={() => form.resetFields()}
            >
                <Form form={form} layout="vertical">
                    <Row>
                        <Col span={11}>
                            <Form.Item
                                label={[1, 6].includes(proposalType) ? '项目类型' : '建库类型'}
                                name={'lib_name'}
                            >
                                <Input placeholder="请输入建库类型" />
                            </Form.Item>
                        </Col>
                        {[2, 5].includes(proposalType) && (
                            <Col span={11} offset={2}>
                                <Form.Item label={'测序策略'} name={'seq_type'}>
                                    <Select
                                        placeholder={'请输入测序策略'}
                                        options={[
                                            {
                                                label: 'novaseqPE150',
                                                value: 'novaseqPE150',
                                            },
                                            {
                                                label: 'novaseqPE250',
                                                value: 'novaseqPE250',
                                            },
                                            {
                                                label: 'BGIT7',
                                                value: 'BGIT7',
                                            },
                                            {
                                                label: 'NextseqPE300',
                                                value: 'NextseqPE300',
                                            },
                                            {
                                                label: 'Pacbio Revio',
                                                value: 'Pacbio Revio',
                                            },
                                        ]}
                                    />
                                </Form.Item>
                            </Col>
                        )}
                        {[2, 5].includes(proposalType) && (
                            <Col span={11}>
                                <Form.Item label={'数据量要求'} name={'require_data'}>
                                    <InputNumber style={{ width: '100%' }} placeholder="请输入数据量要求" />
                                </Form.Item>
                            </Col>
                        )}
                        {[2, 5].includes(proposalType) && (
                            <Col span={11} offset={2}>
                                <Form.Item label="数据量单位" name={'unit_data'}>
                                    <Select
                                        placeholder={'请输入数据量单位'}
                                        options={[
                                            { label: 'G(raw data)', value: 'G(raw data)' },
                                            { label: 'G(clean data)', value: 'G(clean data)' },
                                            { label: 'M(raw reads)', value: 'M(raw reads)' },
                                            { label: '(raw reads)', value: '(raw reads)' },
                                        ]}
                                    />
                                </Form.Item>
                            </Col>
                        )}
                        {[2, 5].includes(proposalType) && (
                            <Col span={11}>
                                <Form.Item label={'片段大小'} name={'fragment_size'}>
                                    <InputNumber style={{ width: '100%' }} placeholder="请输入片段大小" />
                                </Form.Item>
                            </Col>
                        )}
                        {[1, 5, 6, 2].includes(proposalType) && (
                            <Col span={11} offset={2}>
                                <Form.Item label={'是否风险'} name={'is_risk'}>
                                    <Select
                                        placeholder={'请输入样本编号'}
                                        options={[
                                            {
                                                label: '是',
                                                value: '1',
                                            },
                                            {
                                                label: '否',
                                                value: '-1',
                                            },
                                        ]}
                                    />
                                </Form.Item>
                            </Col>
                        )}
                    </Row>
                </Form>
            </BaseModal>
        </>
    );
};

export default Index;
