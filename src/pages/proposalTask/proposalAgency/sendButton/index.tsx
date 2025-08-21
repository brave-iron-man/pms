import React, { Fragment, useState } from 'react';
import { BaseButton } from '@/uiComponents';
import ProposalEmail from '@/pages/commonFormDetail/proposalEmail';
import { message } from 'antd';

interface Props {
    selectedRowKeys: string[];
    list: () => void;
}
const Index = ({ selectedRowKeys, list }: Props) => {
    const [open, setOpen] = useState(false);

    const sendChange = () => {
        if (!selectedRowKeys.length) {
            message.warning('请选择要发送的数据！');
            return;
        } else if (selectedRowKeys.length > 1) {
            message.warning('请选择一条数据进行发送');
            return;
        }
        setOpen(true);
    };
    return (
        <Fragment>
            <BaseButton type="cancel" icon="icon-mailing" iconType="font" onClick={sendChange}>
                发送
            </BaseButton>
            <ProposalEmail
                open={open}
                setOpen={setOpen}
                id={selectedRowKeys[0]}
                isNeedSubmitButton={false}
                list={list}
            />
        </Fragment>
    );
};
export default Index;
