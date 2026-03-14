import style from './index.module.scss';
import Avator from '../avator';
import { Dropdown, MenuProps } from 'antd';
import { DoubleLeftOutlined } from '@ant-design/icons';
import { BaseIcon } from '@/uiComponents';

const Header = () => {
    return (
        <div className={style.header}>
            <div className={style.platName}>
                <BaseIcon icon="icon-PMS" style={{ width: 208 }} />
            </div>
            <div className={style.headerRight}>
                <Avator />
            </div>
        </div>
    );
};

export default Header;
