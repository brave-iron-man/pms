import style from "./index.module.scss";
import Avator from "../avator";
import { Dropdown, MenuProps } from "antd";
import { DoubleLeftOutlined } from "@ant-design/icons";

const Header = () => {
  return (
    <div className={style.header}>
      <div className={style.platName}>pms系统</div>
      <div className={style.headerRight}>
        <Avator />
      </div>
    </div>
  );
};

export default Header;
