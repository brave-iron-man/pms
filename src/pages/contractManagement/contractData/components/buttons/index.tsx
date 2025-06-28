import React, { Fragment } from 'react';
import { BaseButton } from '@/uiComponents';

const marginRight = {
    marginRight: 15,
};
const Index = () => {
    return (
        <Fragment>
            <BaseButton type="success" iconType="symbol" icon="icon-enable" style={marginRight}>
                启用
            </BaseButton>
            <BaseButton type="danger" iconType="symbol" icon="icon-freeze" style={marginRight}>
                冻结
            </BaseButton>
            <BaseButton type="warning" iconType="symbol" icon="icon-abort" style={marginRight}>
                关闭
            </BaseButton>
            <BaseButton type="cancel" iconType="symbol" icon="icon-file" style={marginRight}>
                归档
            </BaseButton>
            <BaseButton type="cancel" iconType="symbol" icon="icon-mailing" style={marginRight}>
                发送邮件
            </BaseButton>
            <BaseButton type="cancel" iconType="symbol" icon="icon-contract">
                下载合同
            </BaseButton>
        </Fragment>
    );
};

export default Index;
