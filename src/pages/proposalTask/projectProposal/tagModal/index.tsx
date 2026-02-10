import React, { useState, Fragment } from 'react';
import { Select, Input, Form, message } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';

interface Props {
    list: () => void;
    selectedRows: ObjType[];
}
const Index = ({ selectedRows, list }: Props) => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState(false);

    // 标记标签
    const addTag = async () => {
        form.validateFields().then(async (values) => {
            const { status, msg } = await request.post(apiMap.addTag, {
                ...values,
                ids: selectedRows.map((item) => item.task_id),
            });
            if (status.value === 200) {
                message.success('标记成功！');
                setOpen(false);
                list();
            } else {
                message.error(msg);
            }
        });
    };
    const tagChange = () => {
        if (!selectedRows.length) {
            message.warning('请选择操作内容！');
            return;
        }
        setOpen(true);
    };
    return (
        <Fragment>
            <BaseButton
                style={{ marginLeft: 10 }}
                type="primary"
                icon="icon-add_print-copy"
                iconType="font"
                onClick={tagChange}
            >
                标记标签
            </BaseButton>
            <BaseModal title="标记标签" open={open} onCancel={() => setOpen(false)} onOk={addTag}>
                <Form form={form} layout="vertical" clearOnDestroy={true}>
                    <Form.Item
                        name="tag_level"
                        label="级别"
                        rules={[
                            {
                                required: true,
                                message: '请选择标签级别',
                            },
                        ]}
                    >
                        <Select
                            options={[
                                {
                                    label: '高',
                                    value: 'HIGH',
                                },
                                {
                                    label: '中',
                                    value: 'MEDIUM',
                                },
                                {
                                    label: '低',
                                    value: 'LOW',
                                },
                            ]}
                            placeholder="请选择标签级别"
                        />
                    </Form.Item>
                    <Form.Item
                        name="tag_content"
                        label="内容"
                        rules={[
                            {
                                required: true,
                                message: '请输入标签内容',
                            },
                        ]}
                    >
                        <Input.TextArea showCount maxLength={100} placeholder="请输入标签内容" />
                    </Form.Item>
                </Form>
            </BaseModal>
        </Fragment>
    );
};
export default Index;
