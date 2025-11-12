import React, { useEffect, useState } from 'react';
import { Form, Table, message, Spin } from 'antd';
import HeaderDetial from '@/components/headerDetail';
import Collapse from '@/components/collapse';
import ApplyContent from './applyContent';
import Button from './button';
import request, { apiMap } from '@/server';
import { getTypeAll } from '@/pages/addedValueManage/tools';
import { getItem, getNumThousandth, getAmountThousandth } from '@/utils/tools';
import { contractColumns, writeOffColumns, proposalColumns, marginBottom } from './data';

interface Props {
    id?: string; // 申请单id
    page: string; // 从哪个列表进入的类型
    title: string; // 详情标题
    activeKey: string;
    sale_man?: string;
    sale_man_id?: string;
    contract_id?: string; // 合同订单id
    contract_code: string; // 合同号
    increment_ratio?: number; // 增值启用比例
    increment_amount?: number; // 增值启用金额
    sub_type?: number; // 0-提前启用，1-启用
    list?: () => void; // 列表接口
}
const Index = (props: Props) => {
    const [form] = Form.useForm();
    const [spinning, setSpinning] = useState<boolean>(false);
    const [totalAmount, setTotalAmount] = useState<number>(0);
    const [incrementInfoRest, setIncrementInfoRest] = useState<Record<string, any>>({});
    const [data, setData] = useState<Record<string, any>>({});
    const [saleManRest, setSaleManRest] = useState<ObjType>({});

    useEffect(() => {
        // 从增值数据和增值启用申请-待提交进来才可以调用该接口
        if (
            props.page === 'data' ||
            ((props.page === 'apply' || props.page === 'changeApply') && props.activeKey === '-1')
        ) {
            getContractData();
        }

        // 非增值数据进入调取接口
        if (props.page !== 'data') {
            addValueApplyDetail(props.id!);
        }
    }, [props]);

    // 获取最新合同、发票、开题数据
    const getContractData = async () => {
        const { data, status, msg } = await request.post(apiMap.getContractData, {
            ids: [props.contract_id],
        });
        if (status.value === 200) {
            setData(data);
            if (props.page === 'data') {
                const { userInfo } = getItem('userStore');
                const { id, contract_code, page, activeKey, sub_type, increment_ratio, increment_amount } = props;
                form.setFieldsValue({
                    fileInfo: [],
                    reason: '',
                    flow_no: '',
                    sale_man: props.sale_man,
                    sale_man_id: props.sale_man_id,
                    old_increment_ratio: increment_ratio ?? data.contractInfo[0]?.increment_ratio,
                    increment_ratio: increment_ratio ?? data.contractInfo[0]?.increment_ratio,
                    old_increment_amount: getAmountThousandth({
                        value: increment_amount ?? data.contractInfo[0]?.increment_amount,
                    }),
                    increment_amount: getAmountThousandth({
                        value: increment_amount ?? data.contractInfo[0]?.increment_amount,
                    }),
                    insert_username: userInfo?.user_name,
                });
                setIncrementInfoRest({
                    id,
                    contract_code,
                    ...getTypeAll({
                        page,
                        activeKey,
                        sub_type,
                    }),
                });
                setTotalAmount(data.contractInfo[0]?.total_amount);
            }
        } else {
            message.error(msg);
        }
    };

    // 获取保存的申请单信息
    const addValueApplyDetail = async (id: string) => {
        const { data, status, msg } = await request.get(apiMap.addValueApplyDetail + id);
        if (status.value === 200) {
            const { fileInfo, incrementInfo, snapshotInfo } = data;
            const snapshot_info = snapshotInfo ? JSON.parse(snapshotInfo.snapshot_info) : {};
            form.setFieldsValue({
                fileInfo,
                reason: incrementInfo.reason,
                flow_no: incrementInfo.flow_no,
                sale_man_id: incrementInfo.sale_man_id,
                increment_ratio: incrementInfo.increment_ratio,
                increment_amount: incrementInfo.increment_amount,
                insert_username: incrementInfo.insert_username,
                sale_dept_id: incrementInfo.sale_dept_id,
                old_increment_ratio: incrementInfo.increment_ratio,
                old_increment_amount: incrementInfo.increment_amount,
            });
            setSaleManRest({
                sale_man: incrementInfo.sale_man,
                sale_dept: incrementInfo.sale_dept,
            });
            setIncrementInfoRest({
                id: incrementInfo.id,
                type: incrementInfo.type,
                sub_type: incrementInfo.sub_type,
                contract_code: incrementInfo.contract_code,
            });
            setTotalAmount(snapshot_info?.contractInfo?.[0]?.total_amount);
            if (!((props.page === 'apply' || props.page === 'changeApply') && props.activeKey === '-1')) {
                setData(snapshot_info);
            }
        } else {
            message.error(msg);
        }
    };

    return (
        <Spin spinning={spinning}>
            <div className="detail-container">
                <HeaderDetial title={props.title}>
                    <Button
                        {...props}
                        form={form}
                        saleManRest={saleManRest}
                        snapshotInfo={data}
                        setSpinning={setSpinning}
                        incrementInfoRest={incrementInfoRest}
                        addValueApplyDetail={addValueApplyDetail}
                        setIncrementInfoRest={setIncrementInfoRest}
                    />
                </HeaderDetial>
                <Collapse
                    defaultActiveKey={['1', '2', '3', '4']}
                    items={[
                        {
                            key: '1',
                            label: '申请内容',
                            children: (
                                <Form form={form} wrapperCol={{ span: 22 }} layout="vertical">
                                    <ApplyContent
                                        form={form}
                                        page={props.page}
                                        incrementInfoRest={incrementInfoRest}
                                        activeKey={props.activeKey}
                                        totalAmount={totalAmount}
                                        setSaleManRest={setSaleManRest}
                                    />
                                </Form>
                            ),
                            style: marginBottom,
                        },
                        {
                            key: '2',
                            label: '合同列表',
                            children: (
                                <Table
                                    rowKey="id"
                                    columns={contractColumns}
                                    dataSource={data?.contractInfo || []}
                                    scroll={{ x: 2300, y: 500 }}
                                    pagination={false}
                                />
                            ),
                            style: marginBottom,
                        },
                        {
                            key: '3',
                            label: '发票核销列表',
                            children: (
                                <Table
                                    rowKey="id"
                                    columns={writeOffColumns}
                                    dataSource={data?.invoiceInfo || []}
                                    scroll={{ x: 1800, y: 500 }}
                                    pagination={false}
                                />
                            ),
                            style: marginBottom,
                        },
                        {
                            key: '4',
                            label: '合同开题列表',
                            children: (
                                <Table
                                    rowKey="id"
                                    columns={proposalColumns}
                                    dataSource={data?.proposalTaskInfo || []}
                                    scroll={{ x: 1800, y: 500 }}
                                    pagination={false}
                                />
                            ),
                        },
                    ]}
                />
            </div>
        </Spin>
    );
};
export default Index;
