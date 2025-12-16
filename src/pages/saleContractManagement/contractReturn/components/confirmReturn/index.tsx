import React, { Fragment, useState } from 'react';
import { Form, DatePicker, Input, message } from 'antd';
import dayjs from 'dayjs';
import type { GetProps } from 'antd';
import { BaseModal, BaseButton } from '@/uiComponents';
import Testers from '@/components/testers';
import request, { apiMap } from '@/server';
import { getItem } from '@/utils/tools';

type RangePickerProps = GetProps<typeof DatePicker.RangePicker>;

type List = {
    return_confirm_username: string;
    return_date: string;
    return_remark?: string;
};
interface Props {
    selectedRowKeys: React.Key[];
    list: () => void;
}
const Index = ({ selectedRowKeys, list }: Props) => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);

    // 打开弹框
    const showModal = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择操作内容！');
            return;
        }
        setOpen(true);
        form.setFieldsValue({
            return_confirm_username: getItem('userStore')?.userInfo?.user_name,
            return_date: dayjs(),
            return_remark: '',
        });
    };

    // 确认
    const handleOk = () => {
        form.validateFields().then(async (data: List) => {
            data.return_date = dayjs(data.return_date).format('YYYY-MM-DD');
            const { status, msg } = await request.post(apiMap.contractConfirmReturn, { ids: selectedRowKeys, ...data });
            if (status.value === 200) {
                message.success('返还成功！');
                setOpen(false);
                list();
            } else {
                message.error(msg);
            }
        });
    };

    const disabledDate: RangePickerProps['disabledDate'] = (current) => {
        return current && current > dayjs().endOf('day');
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
                onCancel={() => setOpen(false)}
            >
                <Form form={form} layout="vertical" clearOnDestroy={true}>
                    <Form.Item
                        label="返还签收人"
                        name="return_confirm_username"
                        valuePropName="defaultValue"
                        rules={[{ required: true, message: '请选择返还签收人' }]}
                    >
                        <Testers placeholder="请选择返还签收人" />
                    </Form.Item>
                    <Form.Item
                        label="返还日期"
                        name="return_date"
                        rules={[{ required: true, message: '请选择返还日期' }]}
                    >
                        <DatePicker
                            disabledDate={disabledDate}
                            placeholder="请选择返还日期"
                            format="YYYY-MM-DD"
                            style={{ width: '100%' }}
                        />
                    </Form.Item>
                    <Form.Item label="备注" name="return_remark" rules={[{ required: false, message: '请输入备注' }]}>
                        <Input.TextArea placeholder="请输入备注" />
                    </Form.Item>
                </Form>
            </BaseModal>
        </Fragment>
    );
};
export default Index;
