import React, { useState, Fragment } from 'react';
import { BaseButton, BaseModal } from '@/uiComponents';
import { message, Select } from 'antd';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import FreeReductionSubmitModal from '../modal/freeReductionSubmitModal';
import ReturnSubmitModal from '../modal/returnSubmitModal';
import request, { apiMap } from '@/server';
import SubmitButton from '../sumbitButton';

type Props = {
    activeKey: string;
    selectedRowKeys: React.Key[];
    selectedRows: Record<string, any>[];
    list: () => void;
};

const Index = ({ selectedRowKeys, selectedRows, list }: Props) => {
    const [days, setDays] = useState('');
    const [delayModal, setDelayModal] = useState<boolean>(false);
    // 返样申请
    const [returnTipsOpen, setReturnTipsOpen] = useState<boolean>(false);
    const [returnFormOpen, setReturnFormOpen] = useState<boolean>(false);
    const [returnFormData, setReturnFormData] = useState<any>({});
    // 费用减免申请
    const [reliefType, setReliefType] = useState('');
    const [reliefOpen, setReliefOpen] = useState<boolean>(false);
    const [reliefData, setReliefData] = useState<any>({});

    // 点击 返样申请
    const checkReturn = () => {
        if (
            selectedRowKeys.length > 1 &&
            selectedRows.every((node: any) => node.return_contact === selectedRows[0].return_contact)
        ) {
            // 多个需要提示
            setReturnFormData({});
            setReturnTipsOpen(true);
        } else if (selectedRowKeys.length === 1) {
            // 需要设置表单默认值
            setReturnFormData({ ...selectedRows[0] });
            setReturnFormOpen(true);
        } else message.warning('请选择操作内容！');
    };

    // 点击 返样申请提示-确认
    const returnConfirm = () => {
        const { return_phone, return_address, send_type, transport, return_type } = selectedRows[0];
        setReturnFormData({
            // 返样联系人
            return_contact: '',
            // 返样联系方式
            return_phone: selectedRows.every((node: any) => node.return_phone === return_phone) ? return_phone : '',
            // 返样联系地址
            return_address: selectedRows.every((node: any) => node.return_address === return_address)
                ? return_address
                : '',
            // 返样方式
            send_type: selectedRows.every((node: any) => node.send_type === send_type) ? send_type : '',
            // 保存方式
            transport: selectedRows.every((node: any) => node.transport === transport) ? transport : '',
            // 返样类型
            return_type: selectedRows.every((node: any) => node.return_type === return_type) ? return_type : '',
        });
        setReturnFormOpen(true);
    };

    // 提交 返样申请
    const returnSubmit = async (datas: any) => {
        const { status, msg } = await request.post(apiMap.returnSample, {
            ids: selectedRowKeys,
            ...datas,
            from: 2,
        });
        if (status.value === 200) {
            list();
            message.success('提交成功！');
        } else {
            message.error(msg);
        }
        setReliefOpen(false);
    };

    // 点击 销毁处理-确认
    const destroyOk = async () => {
        const { status, msg } = await request.post(apiMap.destroySample, {
            ids: selectedRowKeys,
            from: 2, // 销售中心
        });
        if (status.value === 200) {
            list();
            message.success('销毁处理成功！');
        } else {
            message.error(msg);
        }
    };

    // 点击 延期保存
    const modalClick = (setState: React.Dispatch<React.SetStateAction<boolean>>) => {
        if (selectedRowKeys.length === 0) message.warning('请选择操作内容！');
        else setState(true);
    };

    // 点击 延期保存-确认
    const delayOk = async () => {
        const { status, data, msg } = await request.post(apiMap.delaySample, {
            ids: selectedRowKeys,
            days: days,
            from: 2, // 销售中心
        });
        if (status.value === 200) {
            list();
            message.success('延期保存成功！');
        } else {
            message.error(msg);
        }
        setDelayModal(false);
    };

    // 点击 费用减免申请
    const reliefClick = async (type?: string) => {
        if (selectedRowKeys.length === 0) {
            message.warning('请选择操作内容！');
            return;
        }
        const { status, data, msg } = await request.post(apiMap.reliefDetail, {
            ids: selectedRowKeys,
        });
        if (status.value === 200) {
            const { proposal_amount, close_amount, sample_bath } = data;
            setReliefData({
                sample_bath: sample_bath,
                customer_name: selectedRows.map((node) => node.customer_name).join(';'),
                customer_unit: selectedRows.map((node) => node.customer_unit).join(';'),
                proposal_amount,
                close_amount,
            });
            setReliefOpen(true);
            setReliefType(type || '');
        } else {
            message.error(msg);
        }
    };

    // 提交 费用减免申请
    const reliefSubmit = async (datas: any) => {
        const { status, msg } = await request.post(apiMap.reliefSubmit, {
            ids: selectedRowKeys,
            ...datas,
        });
        if (status.value === 200) {
            list();
            message.success('提交成功！');
        } else {
            message.error('提交失败！');
        }
        setReliefOpen(false);
    };

    return (
        <Fragment>
            <BaseButton style={{ marginRight: 16 }} type="cancel" icon="icon-return_apply" onClick={checkReturn}>
                返样申请
            </BaseButton>

            <ButtonRemarkModal
                text="销毁处理"
                type="danger"
                icon="icon-destroy2"
                title="确认提示"
                content="是否确定销毁该订单样品？"
                titleIcon="icon-c_back-copy"
                selectedRowKeys={selectedRowKeys}
                list={destroyOk}
                isRemark={false}
            />

            <BaseButton
                type="warning"
                style={{ marginRight: 16 }}
                icon="icon-postpone"
                onClick={() => modalClick(setDelayModal)}
            >
                延期保存
            </BaseButton>

            <SubmitButton style={{ marginRight: 16 }} onClick={reliefClick} />

            <BaseModal
                title="返样提交提示"
                titleIcon="icon-destroy1"
                open={returnTipsOpen}
                onOk={returnConfirm}
                onCancel={() => setReturnTipsOpen(false)}
            >
                <div>所选订单中的返样联系人不一致请确认是否确定提交该订单？</div>
            </BaseModal>

            <BaseModal
                title="延期保存"
                titleIcon="icon-destroy1"
                open={delayModal}
                onOk={delayOk}
                onCancel={() => setDelayModal(false)}
            >
                <span>请选择延期保存的期限： </span>
                <Select
                    style={{ width: 200 }}
                    value={days}
                    onChange={(value) => setDays(value)}
                    placeholder="请选择延期保存的期限"
                    options={[
                        { label: '6个月', value: '180' },
                        { label: '12个月', value: '360' },
                    ]}
                />
            </BaseModal>

            <ReturnSubmitModal
                open={returnFormOpen}
                setOpen={setReturnFormOpen}
                data={returnFormData}
                list={returnSubmit}
            />

            <FreeReductionSubmitModal
                type={reliefType}
                open={reliefOpen}
                setOpen={setReliefOpen}
                data={reliefData}
                list={reliefSubmit}
            />
        </Fragment>
    );
};
export default Index;
