import React, { useEffect, useState } from 'react';
import { Select, Form, message } from 'antd';
import { BaseButton, BaseModal } from '@/uiComponents';
import request, { apiMap } from '@/server';

interface IProps {
    ids: string[];
    refreshList: () => void;
    resetKeys: () => void;
}

const Index: React.FC<IProps> = (props) => {
    const { ids, refreshList, resetKeys } = props;
    const [open, setOpen] = useState<boolean>(false);

    const [userOptions, setUserOptions] = useState<{ value: string; label: string }[]>([]);
    const [userId, setUserId] = useState<string>('');

    const [userData, setUserData] = useState<ObjType>([]);
    const [form] = Form.useForm();
    const handleOK = async () => {
        try {
            const values = await form.validateFields();
            const { status } = await request.post(apiMap.acceptOrderTask, {
                ids: ids,
                datas: {
                    receive_user: userId,
                    receive_username: values.name,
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

    const getUsers = async () => {
        try {
            const { data, status } = await request.get(apiMap.getEmployeeInfo, {
                employee_id: '',
                depart_ids: '',
            });
            if (status.value === 200) {
                const dataArr = data.employee.map((item: ObjType) => {
                    return {
                        value: item.name_cn,
                        label: item.name_cn,
                    };
                });
                setUserData(data.employee);
                setUserOptions(dataArr);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const userChange = (value: ObjType) => {
        const targetUser = userData.find((item: ObjType) => item.name_cn === value);
        setUserId(targetUser.id);
    };
    const openModal = () => {
        if (ids.length < 1) {
            message.warning('请选择要接收的订单');
            return;
        }
        setOpen(true);
    };

    useEffect(() => {
        if (open) {
            getUsers();
        }
    }, [open]);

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
                    <Form.Item label="接收人" name="name" rules={[{ required: true, message: '请选择接收人' }]}>
                        <Select
                            showSearch
                            placeholder="请选择接收人"
                            style={{ width: '100%' }}
                            options={userOptions}
                            onChange={userChange}
                        />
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
