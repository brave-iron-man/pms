import React, { useState } from 'react';
import { Form, message } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';
import UserAllListByDeptNo from '@/components/userAllListByDeptNo';

interface IProps {
    ids: string[];
    refreshList: () => void;
    resetKeys: () => void;
}

const Index: React.FC<IProps> = (props) => {
    const { ids, refreshList, resetKeys } = props;
    const [open, setOpen] = useState<boolean>(false);
    const [userName, setUserName] = useState<string>('');

    const [form] = Form.useForm();
    const handleOK = async () => {
        try {
            const values = await form.validateFields();
            const { status } = await request.post(apiMap.acceptOrderTask, {
                ids: ids,
                datas: {
                    receive_user: values.id,
                    receive_username: userName,
                },
            });
            if (status.value === 200) {
                message.success('接收成功！');
                refreshList();
                resetKeys();
                setOpen(false);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const userChange = (info: ObjType) => {
        setUserName(info.user_name);
    };

    const openModal = () => {
        if (ids.length < 1) {
            message.warning('请选择要接收的订单');
            return;
        }
        setOpen(true);
    };

    return (
        <>
            <BaseModal
                title={'接收操作'}
                titleIcon={'icon-g_reception'}
                open={open}
                onOk={handleOK}
                onCancel={() => setOpen(false)}
            >
                <Form form={form}>
                    <Form.Item label="接收人" name="id" rules={[{ required: true, message: '请选择接收人' }]}>
                        <UserAllListByDeptNo deptNos={[6]} setUserInfo={userChange} />
                    </Form.Item>
                </Form>
            </BaseModal>
            <BaseButton type={'success'} icon={'icon-reception'} style={{ marginRight: '10px' }} onClick={openModal}>
                接收
            </BaseButton>
        </>
    );
};

export default Index;
