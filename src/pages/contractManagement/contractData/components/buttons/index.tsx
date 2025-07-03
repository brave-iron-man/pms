import React, { Fragment } from 'react';
import { Dropdown, MenuProps } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonModal from '@/pages/contractManagement/components/buttonModal';
import { buttonData } from '@/pages/contractManagement/contractData/data';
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
                <ButtonModal {...item} key={index} selectedRowKeys={[]} list={() => {}} />
            ))}
            <BaseButton type="cancel" icon="icon-mailing" style={marginRight}>
                发送邮件
            </BaseButton>
            <Dropdown menu={{ items }}>
                <BaseButton type="cancel" icon="icon-contract">
                    下载合同
                </BaseButton>
            </Dropdown>
        </Fragment>
    );
};

export default Index;
