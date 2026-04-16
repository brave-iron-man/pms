import { Tabs, TabsProps } from "antd";
import style from "./index.module.scss";

const BaseTabs: React.FC<TabsProps> = (props) => {
  return (
    <div className={style.baseTabs}>
      <Tabs
        {...props}
        destroyOnHidden={true}
      />
    </div>
  );
};

export default BaseTabs;
