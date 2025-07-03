import React, { Fragment } from 'react';
import { Dropdown, MenuProps } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/pages/contractManagement/components/buttonRemarkModal';
import { buttonData } from '@/pages/contractManagement/contractData/data';
import SendEmail from './../sendEmail';

const marginRight = { marginRight: 16 };

const items: MenuProps['items'] = [
    {
        key: '1',
        label: '下载 word',
    },
    {
        key: '2',
        label: '下载 PDF',
    },
];
const Index = () => {
    return (
        <Fragment>
            {buttonData.map((item: any, index: number) => (
                <ButtonRemarkModal {...item} key={index} selectedRowKeys={[]} list={() => {}} />
            ))}
            <SendEmail selectedRowKeys={[]} list={() => {}} />
            <Dropdown menu={{ items }}>
                <BaseButton type="cancel" icon="icon-contract">
                    下载合同
                </BaseButton>
            </Dropdown>
        </Fragment>
    );
};

export default Index;
