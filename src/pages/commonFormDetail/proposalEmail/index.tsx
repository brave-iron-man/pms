import React, { useEffect, Fragment, useState } from 'react';
import { Form, Input, message, Select } from 'antd';
import { Drawer, BaseButton } from '@/uiComponents';
import Editor from '@/components/editor';
import MultiEmailInput from '@/components/multiEmailInput';
import FilesLocalUpload from '@/components/filesLocalUpload';
import SubmitModal from '../submitModal';
import request, { apiMap } from '@/server';
import { tabsStore } from '@/stores';

interface Props {
    id: string;
    content?: string | React.ReactNode;
    open: boolean;
    title?: string;
    okText?: string;
    proposalType?: number;
    productlineCode?: string;
    isNeedSubmitButton?: boolean;
    setOpen: (value: boolean) => void;
    getSubmitData?: () => ObjType;
    list?: () => void;
}
const Index = ({
    id,
    content,
    open,
    setOpen,
    getSubmitData,
    list,
    proposalType,
    productlineCode,
    isNeedSubmitButton = true,
    title = '提交并发送',
    okText = '提交并发送',
}: Props) => {
    const detailKey = tabsStore.activeKey;
    const { removeTabKeys } = tabsStore;
    const [form] = Form.useForm();
    const [emailRestValue, setEmailRestValue] = useState<Record<string, any>>({});
    const [isSubmit, setIsSubmit] = useState<boolean>(false);
    const [submitOpen, setSubmitOpen] = useState<boolean>(false);
    const [emailList, setEmailList] = useState<ObjType[]>([]);
    // const [proposalData, setProposalData] = useState<ObjType>({});

    useEffect(() => {
        if (open) {
            setIsSubmit(false);
            getProposalEmailInfo();
        }
    }, [open]);

    // 获取开题单邮件信息
    const getProposalEmailInfo = async () => {
        const { data, status, msg } = await request.post(apiMap.getProposalEmailInfo, {
            id,
        });
        if (status.value === 200) {
            // setProposalData(data);
            setTimeout(() => {
                listmodel(data);
            }, 1000);
        } else {
            message.error(msg);
        }
    };

    // 获取邮件模版列表
    const listmodel = async (proposalData: ObjType) => {
        const platform = 'PMS运营开题单';
        const { data, status, msg }: any = await request.post(apiMap.listmodel, {
            page: 1,
            page_size: 10000,
            platform,
        });
        if (status.value === 200) {
            // const arr: ObjType[] = [];
            // data.result.forEach((item: ObjType) => {
            //     arr.push({
            //         label: item.model_name.substr(platform.length + 1),
            //         value: item.id,
            //     });
            //     setEmailList(arr);
            // });
            if (proposalType === 4) {
                const obj = data.result.find((item: ObjType) => item.model_name === 'PMS运营开题单-仅分析');
                getEmailPreview(obj?.id, proposalData);
            } else if (productlineCode) {
                const obj = data.result.find((item: ObjType) => item.product_line_codes?.includes(productlineCode));
                getEmailPreview(obj?.id, proposalData);
            } else {
                message.warning('缺少产品线或产品线不对！');
            }
        } else {
            message.error(msg);
        }
    };
    // 获取模板数据
    const getEmailPreview = async (emailId: string, proposalData: ObjType) => {
        const { data, status, msg }: any = await request.get(apiMap.emailPreview + emailId);
        if (status.value === 200) {
            const { send_to, send_cc, email_subject, content, ...rest } = data;
            let customer_name = proposalData.orderList?.[0]?.customer_name;
            let customer_emails = proposalData.orderList?.[0]?.customer_email;
            let sale_emails = proposalData.orderList?.[0]?.sale_email;
            if (proposalData?.orderList?.length > 1) {
                if (proposalData.orderList.slice(1).some((item: ObjType) => item.customer_name !== customer_name)) {
                    customer_name = '';
                }
                proposalData.orderList.slice(1).forEach((item: ObjType) => {
                    const saleEmails = item.sale_email.split('');
                    saleEmails.forEach((subItem: string) => {
                        if (sale_emails.includes(subItem)) {
                            sale_emails += `;${subItem}`;
                        }
                    });
                    if (customer_name) {
                        const customerEmails = item.customer_email.split('');
                        customerEmails.forEach((subItem: string) => {
                            if (!customer_emails.includes(subItem)) {
                                customer_emails += `;${subItem}`;
                            }
                        });
                    } else {
                        customer_emails = '';
                    }
                });
            }
            form.setFieldsValue({
                send_to: send_to.replace('${customer_emails}', customer_emails),
                send_cc: send_cc
                    .replace('${sale_emails}', sale_emails)
                    .replace('${public_emails}', proposalData.public_email),
                email_subject: email_subject
                    .replace('${contract_name}', customer_name)
                    .replace('${contract_num}', proposalData.contract_num)
                    .replace('${sub_project_code}', proposalData.sub_project_code)
                    .replace('${customer_name}', customer_name)
                    .replace('${customer_unit}', proposalData.customer_unit),
                content: content
                    .replace('${customer_name}', customer_name)
                    .replace('${storage_codes}', proposalData.storage_codes)
                    .replace('${sample_num}', proposalData.sample_num)
                    .replace('${task_code}', proposalData.task_code),
            });
            setEmailRestValue(rest);
        } else {
            message.error(msg);
        }
    };

    // 提交接口
    const submitProposal = async (remark: string) => {
        const { status, msg } = await request.post(apiMap.submitProposal, {
            ...getSubmitData?.(),
            remark,
        });
        if (status.value === 200) {
            sendProposal();
            setIsSubmit(true);
        } else {
            message.success(msg);
        }
    };

    // 发送邮件接口
    const sendProposal = async () => {
        const { fileInfo, ...rest } = await form.validateFields();
        const formData: ObjType = new FormData();
        formData.append('id', id);
        formData.append(
            'emailModel',
            JSON.stringify({
                ...rest,
                ...emailRestValue,
            }),
        );
        if (fileInfo?.length) {
            fileInfo.forEach((file: any) => {
                formData.append('files', file);
            });
        }
        // 发送接口
        const { status, msg } = await request.post(apiMap.sendProposal, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        if (status.value === 200) {
            if (isNeedSubmitButton) {
                removeTabKeys(detailKey);
            } else {
                setOpen(false);
            }
            list?.();
            setIsSubmit(false);
        } else {
            message.error(msg);
        }
    };

    // 发送邮件
    const validatorChange = () => {
        form.validateFields().then(async () => {
            // 判断是否需要提交功能
            if (isNeedSubmitButton) {
                if (isSubmit) {
                    sendProposal();
                } else {
                    setSubmitOpen(true);
                }
            } else {
                sendProposal();
            }
        });
    };

    return (
        <Fragment>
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
                    {/* <Form.Item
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
                        <Select showSearch  optionFilterProp="label" options={emailList} placeholder="请选择邮件模板" onChange={getEmailPreview} />
                    </Form.Item> */}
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
            <SubmitModal content={content} open={submitOpen} setOpen={setSubmitOpen} list={submitProposal} />
        </Fragment>
    );
};
export default Index;
