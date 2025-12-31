import React, { useEffect, Fragment, useState } from 'react';
import { Form, Input, message, Select } from 'antd';
import { Drawer, BaseButton } from '@/uiComponents';
import Editor from '@/components/editor';
import MultiEmailInput from '@/components/multiEmailInput';
import FilesLocalUpload from '@/components/filesLocalUpload';
import ReviewModal from './../reviewModal';
import { ButtonType } from '@/uiComponents/button';
import request, { apiMap } from '@/server';

interface Props {
    title?: string;
    okText?: string;
    buttonIcon?: string;
    buttonText?: string;
    isNeedSubmitButton?: boolean;
    selectedRowKeys: string[];
    list?: () => void;
}
const Index = ({
    selectedRowKeys,
    buttonIcon = 'icon-zengzhishenhe',
    buttonText = '审核并发送',
    isNeedSubmitButton = true,
    title = '审核并发送',
    okText = '审核并发送',
    list,
}: Props) => {
    const [form] = Form.useForm();
    const [open, setOpen] = useState<boolean>(false);
    const [reviewOpen, setReviewOpen] = useState<boolean>(false);
    const [storageData, setStorageData] = useState<ObjType>({});
    const [emailList, setEmailList] = useState<ObjType[]>([]);
    const [emailRestValue, setEmailRestValue] = useState<Record<string, any>>({});
    const [isSubmit, setIsSubmit] = useState<boolean>(false);

    useEffect(() => {
        if (open) {
            setIsSubmit(false);
            listmodel();
            getEmailInfo();
        }
    }, [open]);
    // 获取开题单邮件信息
    const getEmailInfo = async () => {
        const { data, status, msg } = await request.post(apiMap.getEmailInfo, {
            id: selectedRowKeys[0],
        });
        if (status.value === 200) {
            setStorageData(data);
        } else {
            message.error(msg);
        }
    };

    // 获取邮件模版列表
    const listmodel = async () => {
        const str = 'PMS运营委外质检';
        const { data, status, msg }: any = await request.post(apiMap.listmodel, {
            page: 1,
            page_size: 10000,
            platform: str,
        });
        if (status.value === 200) {
            const arr: ObjType[] = [];
            data.result.forEach((item: ObjType) => {
                if (item.model_name.includes(str)) {
                    arr.push({
                        label: item.model_name.substr(str.length + 1),
                        // label: item.platform.substr(str.length),
                        value: item.id,
                    });
                    setEmailList(arr);
                }
            });
        } else {
            message.error(msg);
        }
    };
    // 获取模板数据
    const getEmailPreview = async (emailId: string) => {
        const { data, status, msg }: any = await request.get(apiMap.emailPreview + emailId);
        if (status.value === 200) {
            const { send_to, send_cc, email_subject, content, ...rest } = data;
            form.setFieldsValue({
                send_to: send_to.replace('${customer_emails}', storageData.customer_email),
                send_cc: send_cc.replace('${sale_emails}', storageData.sale_email),
                email_subject: email_subject
                    .replace('${contract_name}', storageData.customer_name)
                    .replace('${contract_num}', storageData.contract_num)
                    .replace('${customer_name}', storageData.customer_name)
                    .replace('${customer_unit}', storageData.customer_unit),
                content: content
                    .replace('${customer_name}', storageData.customer_name)
                    .replace('${storage_code}', storageData.storage_code)
                    .replace('${sample_num}', storageData.sample_num)
                    .replace('${sample_names}', storageData.detailList.map((item: ObjType) => item.name_cn).join(';')),
            });
            setEmailRestValue(rest);
        } else {
            message.error(msg);
        }
    };

    // 提交接口
    const qualityExamine = async (datas: Record<string, string>) => {
        const { status, msg } = await request.post(apiMap.qualityExamine, datas);
        if (status.value === 200) {
            getEmailInfoSend();
            setIsSubmit(true);
        } else {
            message.success(msg);
        }
    };

    // 发送邮件接口
    const getEmailInfoSend = async () => {
        const { fileInfo, email_value, ...rest } = await form.validateFields();
        const formData: ObjType = new FormData();
        formData.append('id', selectedRowKeys[0]);
        formData.append(
            'emailModel',
            JSON.stringify({
                ...rest,
                ...emailRestValue,
            })
        );
        if (fileInfo?.length) {
            fileInfo.forEach((file: any) => {
                formData.append('files', file);
            });
        }
        // 发送接口
        const { status, msg } = await request.post(apiMap.getEmailInfoSend, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        if (status.value === 200) {
            setOpen(false);
            list?.();
        } else {
            message.error(msg);
        }
    };

    // 校验
    const validatorChange = () => {
        form.validateFields().then(async () => {
            if (isNeedSubmitButton) {
                if (isSubmit) {
                    getEmailInfoSend();
                } else {
                    setReviewOpen(true);
                }
            } else {
                getEmailInfoSend();
            }
        });
    };

    const drawerChange = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择要操作的数据！');
            return;
        } else if (selectedRowKeys.length > 1) {
            message.warning('只能选择一条数据！');
            return;
        }
        setOpen(true);
    };

    return (
        <Fragment>
            <BaseButton type="cancel" icon={buttonIcon} style={{ marginRight: 10 }} onClick={drawerChange}>
                {buttonText}
            </BaseButton>
            <Drawer
                width={1200}
                title={title}
                okText={okText}
                cancelText="取消"
                open={open}
                closeIcon={false}
                onClose={() => setOpen(false)}
                onOk={validatorChange}
            >
                <Form form={form} colon={false} clearOnDestroy={true}>
                    <Form.Item
                        label="邮件模板"
                        name="email_value"
                        labelAlign="left"
                        labelCol={{ span: 2 }}
                        wrapperCol={{ span: 12 }}
                        rules={[
                            {
                                required: true,
                                message: '请选择邮件模板',
                            },
                        ]}
                    >
                        <Select options={emailList} placeholder="请选择邮件模板" onChange={getEmailPreview} />
                    </Form.Item>
                    <Form.Item
                        label="收件人"
                        name="send_to"
                        labelAlign="left"
                        labelCol={{ span: 2 }}
                        valuePropName="emailValue"
                        rules={[
                            {
                                required: true,
                                message: '请填写收件人',
                            },
                        ]}
                    >
                        <MultiEmailInput
                            isStar={false}
                            labelStyle={{ marginRight: 0 }}
                            boxStyle={{ marginBottom: 0 }}
                        />
                    </Form.Item>
                    <Form.Item
                        label="抄送人"
                        name="send_cc"
                        labelAlign="left"
                        labelCol={{ span: 2 }}
                        valuePropName="emailValue"
                        rules={[
                            {
                                required: true,
                                message: '请填写抄送人',
                            },
                        ]}
                    >
                        <MultiEmailInput
                            isStar={false}
                            labelStyle={{ marginRight: 0 }}
                            boxStyle={{ marginBottom: 0 }}
                        />
                    </Form.Item>
                    <Form.Item
                        label="邮件主题"
                        name="email_subject"
                        labelAlign="left"
                        labelCol={{ span: 2 }}
                        wrapperCol={{ span: 12 }}
                        rules={[
                            {
                                required: true,
                                message: '请填写邮件主题',
                            },
                        ]}
                    >
                        <Input placeholder="请填写邮件主题" />
                    </Form.Item>
                    <Form.Item
                        name="content"
                        valuePropName="defaultHtml"
                        rules={[
                            {
                                required: true,
                                message: '请填写邮件内容',
                            },
                        ]}
                    >
                        <Editor form={form} formKey="content" />
                    </Form.Item>
                    <Form.Item
                        label="添加附件"
                        name="fileInfo"
                        valuePropName="fileInfo"
                        labelAlign="left"
                        labelCol={{ span: 2 }}
                        wrapperCol={{ span: 22 }}
                    >
                        <FilesLocalUpload />
                    </Form.Item>
                </Form>
            </Drawer>
            <ReviewModal open={reviewOpen} setOpen={setReviewOpen} list={qualityExamine} />
        </Fragment>
    );
};
export default Index;
