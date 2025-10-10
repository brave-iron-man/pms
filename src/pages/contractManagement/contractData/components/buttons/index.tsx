import React, { Fragment, useMemo } from 'react';
import { Dropdown, MenuProps, message } from 'antd';
import { BaseButton } from '@/uiComponents';
import ButtonRemarkModal from '@/components/buttonRemarkModal';
import { buttonData } from '@/pages/contractManagement/contractData/data';
import SendEmail from '@/pages/contractManagement/components/sendEmail';
import request, { apiMap } from '@/server';
import { getPermission } from '@/utils/tools';

interface IProps {
    list: () => void;
    selectedRowKeys: React.Key[];
}
const Index = ({ selectedRowKeys, list }: IProps) => {
    // 启用、冻结、关闭、归档
    const contractOpenChange = (type: string) => {
        const apis: Record<string, string> = {
            open: apiMap.contractOpen,
            freeze: apiMap.contractFreeze,
            close: apiMap.contractClose,
            file: apiMap.contractFile,
        };

        return async () => {
            const { status, msg } = await request.post(apis[type], {
                id: selectedRowKeys[0],
            });
            if (status.value === 200) {
                list();
            } else {
                message.error(msg);
            }
        };
    };

    // 下载合同
    const contractDown = async (down_type: string) => {
        if (selectedRowKeys.length > 100) {
            message.warning('防止下载超时，每次最多只能下载100条数据！');
            return;
        }
        const { data, status, msg } = await request.post(apiMap.contractDown, {
            down_type,
            ids: selectedRowKeys,
        });
        if (status.value === 200) {
            message.success('下载成功！');
            location.href = data.url;
        } else {
            message.error(msg);
        }
    };

    const items: MenuProps['items'] = useMemo(
        () => [
            {
                key: '1',
                label: <span onClick={() => contractDown('docx')}>下载 word</span>,
            },
            {
                key: '2',
                label: <span onClick={() => contractDown('pdf')}>下载 PDF</span>,
            },
        ],
        [selectedRowKeys]
    );

    return (
        <Fragment>
            {buttonData.map(
                (item: any, index: number) =>
                    getPermission(item.key) && (
                        <ButtonRemarkModal
                            {...item}
                            key={index}
                            exclusive={true}
                            selectedRowKeys={selectedRowKeys}
                            list={contractOpenChange(item.buttonType)}
                        />
                    )
            )}
            {getPermission('pms_business_contract_data_email') && (
                <SendEmail biz_src="contract" selectedRowKeys={selectedRowKeys} />
            )}
            {getPermission('pms_business_contract_data_download') && (
                <Dropdown menu={{ items }}>
                    <BaseButton type="cancel" icon="icon-contract">
                        下载合同
                    </BaseButton>
                </Dropdown>
            )}
        </Fragment>
    );
};

export default Index;
