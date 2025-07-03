import React, { Fragment, useMemo } from 'react';
import { Dropdown, MenuProps } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/pages/contractManagement/components/buttonRemarkModal';
import { buttonData } from '@/pages/contractManagement/contractData/data';
import SendEmail from './../sendEmail';

const Index = () => {
    const downloadChnage = (value: string) => {
        console.log(value);
    };

    const items: MenuProps['items'] = useMemo(
        () => [
            {
                key: '1',
                label: <span onClick={() => downloadChnage('1')}>下载 word</span>,
            },
            {
                key: '2',
                label: <span onClick={() => downloadChnage('2')}>下载 PDF</span>,
            },
        ],
        []
    );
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
