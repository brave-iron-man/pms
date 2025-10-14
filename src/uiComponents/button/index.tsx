import React from 'react';
import { Button, ButtonProps } from 'antd';
import cn from 'classnames';
import BaseIcon from '../icon';
import { getPermission } from '@/utils/tools';

export type ButtonType =
    | 'default'
    | 'primary'
    | 'dashed'
    | 'link'
    | 'text'
    | 'warning'
    | 'danger'
    | 'cancel'
    | 'success';

export type BaseButtonProps = Omit<ButtonProps, 'type'> &
    (
        | {
              type?: ButtonType;
              iconType?: 'antd';
              icon?: string | React.ReactNode;
              iconClass?: never;
              code?: string;
          }
        | {
              type?: ButtonType;
              iconType?: 'font' | 'symbol';
              icon?: string;
              iconClass?: string;
              code?: string;
          }
    );

const BaseButton: React.FC<BaseButtonProps> = (props) => {
    const { className, type, iconType = 'symbol', icon, iconClass, code, ...rest } = props;

    const defaultFontStyle = { fontSize: '14px' };

    const defaultSymbolStyle = {
        width: '16px',
        height: '16px',
    };

    if (!code || getPermission(code)) {
        return (
            <Button
                className={cn(className, type ? `ant-btn-${type}` : '')}
                icon={
                    iconType !== 'antd' && icon ? (
                        <BaseIcon
                            type={iconType}
                            icon={icon as string}
                            iconClass={iconClass}
                            style={iconType === 'font' ? defaultFontStyle : defaultSymbolStyle}
                        />
                    ) : (
                        icon
                    )
                }
                {...rest}
            ></Button>
        );
    }
};

export default BaseButton;
