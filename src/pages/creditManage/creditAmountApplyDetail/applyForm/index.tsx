import React from 'react';
import { Form, Input, Row, Col, DatePicker, FormInstance, message } from 'antd';
import type { GetProps } from 'antd';
import dayjs from 'dayjs';
import StorageCodeModal from './storageCodeModal';
import ProposalTaskCodeModal from './proposaltaskCodeModal';
import FilesUpload from '@/components/filesUpload';
import UserAllListByDeptNo from '@/components/userAllListByDeptNo';
import { decimalNumRe, negativeDecimalNumRe } from '@/utils/regular';

type RangePickerProps = GetProps<typeof DatePicker.RangePicker>;
interface IProps {
    form: FormInstance;
    type: string;
    page: string;
    tab?: number;
    credit_type?: number;
    fileInfo: ObjType[];
    selectedSale: ObjType;
    selectedOrder: ObjType;
    contractId: string;
    targetId: string;
    beforeSave: () => Promise<void>;
    setSelectedOrder: (value: ObjType) => void;
    setSelectedSale: (value: ObjType) => void;
}

const Index: React.FC<IProps> = (props) => {
    const {
        form,
        page,
        type,
        credit_type,
        targetId,
        fileInfo,
        setSelectedOrder,
        selectedSale,
        setSelectedSale,
        beforeSave,
    } = props;

    const proposalAmount = Form.useWatch('proposal_amount', form);
    const saleChange = async (info: ObjType) => {
        try {
            setSelectedSale(info);
            if (info) {
                form.setFieldValue('depart', info.dept_name);
                form.setFieldValue('storage_code', '');
            }
        } catch (error) {
            console.log(error);
        }
    };
    const disabledDate: RangePickerProps['disabledDate'] = (current) => {
        // 获取今天的日期
        const today = dayjs();
        // 禁用今天之前的所有日期
        return dayjs(current).isBefore(today, 'day');
    };

    return (
        <Form form={form} style={{ padding: '20px' }} layout="vertical">
            <Row>
                <Col span={5}>
                    <Form.Item label="申请单号" name="flow_no">
                        <Input disabled placeholder="系统自动生成" />
                    </Form.Item>
                </Col>

                <Col span={5} offset={1}>
                    <Form.Item
                        label={'所属销售'}
                        name={'apply_user_id'}
                        rules={[{ required: true, message: '请输入所属销售' }]}
                    >
                        <UserAllListByDeptNo
                            deptNos={[3]}
                            callback={saleChange}
                            disabled={page === 'saleCreditAmountApplyDetail' ? true : type === 'view'}
                        />
                    </Form.Item>
                </Col>

                <Col span={5} offset={1}>
                    <Form.Item label="用户部门" name="depart">
                        <Input disabled placeholder="自动带出" />
                    </Form.Item>
                </Col>

                <Col span={5} offset={1}>
                    <Form.Item
                        label={credit_type === 0 ? '预计开题金额' : '结题单总金额'}
                        name={'proposal_amount'}
                        rules={[
                            {
                                required: true,
                                validator: (rule, value) => {
                                    if (credit_type === 0) {
                                        const v =
                                            typeof value === 'undefined' ? '' : value.toString().replace(/,/g, '');
                                        if (!v) {
                                            return Promise.reject(`请输入预计开题金额`);
                                        } else if (!negativeDecimalNumRe.test(v)) {
                                            return Promise.reject(`请输入正确的预计开题金额`);
                                        }
                                        return Promise.resolve();
                                    } else {
                                        if (!value && value !== 0) {
                                            return Promise.reject(`结题单总金额不能为空`);
                                        }
                                        return Promise.resolve();
                                    }
                                },
                            },
                        ]}
                    >
                        <Input
                            placeholder={credit_type === 0 ? '预计开题金额' : '系统自动带出'}
                            disabled={type === 'view' || credit_type !== 0}
                        />
                    </Form.Item>
                </Col>

                <Col span={5}>
                    <Form.Item
                        label="申请信用金额"
                        name="apply_credit_amount"
                        rules={[
                            {
                                required: true,
                                validator: (rule, value) => {
                                    const v = typeof value === 'undefined' ? '' : value.toString().replace(/,/g, '');
                                    if (!v) {
                                        return Promise.reject('请输入申请信用金额！');
                                    } else if (!negativeDecimalNumRe.test(v)) {
                                        return Promise.reject('请输入正确的申请信用金额！');
                                    }
                                    // else if (value > proposalAmount) {
                                    //   return Promise.reject(
                                    //     `申请信用金额大于${
                                    //       credit_type === 0 ? "预计开题金额" : "结题单总金额"
                                    //     }!`
                                    //   );
                                    // }
                                    return Promise.resolve();
                                },
                            },
                        ]}
                    >
                        <Input placeholder="请输入申请信用金额" disabled={type === 'view'} />
                    </Form.Item>
                </Col>

                <Col span={5} offset={1}>
                    <Form.Item
                        label="预计核销日期"
                        name="verif_date"
                        rules={[{ required: true, message: '请选择预计核销日期' }]}
                    >
                        <DatePicker
                            placeholder="请选择预计核销日期"
                            style={{ width: '100%' }}
                            disabled={type === 'view'}
                            disabledDate={disabledDate}
                        />
                    </Form.Item>
                </Col>

                {credit_type === 0 && (
                    <Col span={5} offset={1}>
                        <Form.Item
                            label="入库单号"
                            name="storage_code"
                            rules={[{ required: true, message: '请选择入库单号!' }]}
                        >
                            <StorageCodeModal
                                employee_id={selectedSale?.id}
                                disabled={type === 'view'}
                                onChange={(storage_code: string, data?: ObjType) => {
                                    setSelectedOrder((preValue: ObjType) => {
                                        return { ...preValue, code: storage_code, id: data?.id };
                                    });
                                }}
                            />
                        </Form.Item>
                    </Col>
                )}
                {credit_type !== 0 && (
                    <Col span={5} offset={1}>
                        <Form.Item
                            label="开题单号"
                            name="task_code"
                            rules={[{ required: true, message: '请输入开题单号!' }]}
                        >
                            <ProposalTaskCodeModal
                                employee_id={selectedSale?.id}
                                disabled={type === 'view'}
                                onChange={(value: string, record?: ObjType) => {
                                    setSelectedOrder((preValue: ObjType) => {
                                        return { ...preValue, code: value, id: record?.id };
                                    });
                                    form.setFieldsValue({
                                        proposal_amount: record?.proposal_amount,
                                    });
                                }}
                            />
                        </Form.Item>
                    </Col>
                )}

                <Col span={24}>
                    <Form.Item
                        label="申请原因"
                        name="apply_reason"
                        rules={[{ required: true, message: '请输入申请原因!' }]}
                    >
                        <Input.TextArea placeholder="请输入申请原因" disabled={type === 'view'} />
                    </Form.Item>
                </Col>

                <Col span={24}>
                    <Form.Item label="附件" rules={[{ required: true, message: '请上传附件!' }]}>
                        <FilesUpload
                            id={targetId}
                            fileInfo={fileInfo}
                            disabled={type === 'view'}
                            beforeUploadMethod={beforeSave}
                            path={'pms.credit.credits'}
                        />
                    </Form.Item>
                </Col>
            </Row>
        </Form>
    );
};

export default Index;
