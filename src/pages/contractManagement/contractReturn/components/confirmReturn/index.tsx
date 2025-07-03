import React, { Fragment, useEffect, useState } from 'react';
import { Form, DatePicker, Input, message } from 'antd';
import dayjs from 'dayjs';
import { BaseModal, BaseButton } from '@/uiComponents';
import Testers from '@/components/testers';

type List = {
    tester: string;
    return_date: string;
    remark?: string;
};
interface Props {
    selectedRowKeys: React.Key[];
    list: (value: List) => void;
}
const Index = ({ selectedRowKeys, list }: Props) => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);

    const showModal = () => {
        // if (!selectedRowKeys.length) {
        //     message.warning('请选择操作内容！');
        //     return;
        // }
        setOpen(true);
    };

    const handleOk = () => {
        form.validateFields().then((data: List) => {
            data.return_date = dayjs(data.return_date).format('YYYY-MM-DD');
            list(data);
            handleCancel();
        });
    };
    const handleCancel = () => {
        setOpen(false);
        form.resetFields();
    };
    return (
        <Fragment>
            <BaseButton type="cancel" onClick={showModal} icon="icon-confirm_return" style={{ marginRight: 16 }}>
                确认返还
            </BaseButton>
            <BaseModal
                title="确认返还操作"
                titleIcon="icon-back"
                width={500}
                open={open}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        label="返还签收人"
                        name="tester"
                        rules={[{ required: true, message: '请选择返还签收人' }]}
                    >
                        <Testers placeholder="请选择返还签收人" mode="multiple" />
                    </Form.Item>
                    <Form.Item
                        label="返还日期"
                        name="return_date"
                        rules={[{ required: true, message: '请选择返还日期' }]}
                    >
                        <DatePicker placeholder="请选择返还日期" format="YYYY-MM-DD" style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item label="备注" name="remark" rules={[{ required: false, message: '请输入备注' }]}>
                        <Input.TextArea placeholder="请输入备注" />
                    </Form.Item>
                </Form>
            </BaseModal>
        </Fragment>
    );
};
export default Index;
