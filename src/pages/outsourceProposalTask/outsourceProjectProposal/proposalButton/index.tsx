import React, { useCallback } from "react";
import { Dropdown, MenuProps, message } from "antd";
import { BaseButton, BaseIcon } from "@/uiComponents";
import { UpOutlined } from "@ant-design/icons";
import style from "./index.module.scss";

interface IProps {
  ids: string[];
  resetKeys: () => void;
  refreshList: () => void;
}

const Index: React.FC<IProps> = (props) => {
  const { ids, refreshList, resetKeys } = props;

  const handleClick = (key: string) => {
    if (ids.length < 1) {
      message.warning(`请至少选择一条数据！`);
      return;
    }
    if (ids.length > 1) {
      message.warning(`只能对单条数据进行操作,请重新选择！`);
      return;
    }
    console.log(key);
  };

  const items: MenuProps["items"] = [
    {
      key: "1",
      label: (
        <div
          className={style.menuItem}
          onClick={() => handleClick("全委外")}
        >
          <BaseIcon
            icon={"icon-full_outsourcing"}
            iconClass={style.icon}
          />
          <span className={style.menuItemText}>全委外</span>
        </div>
      ),
    },
    {
      key: "2",
      label: (
        <div
          className={style.menuItem}
          onClick={() => handleClick("委外测序")}
        >
          <BaseIcon
            icon={"icon-outsourced_sequencing"}
            iconClass={style.icon}
          />
          <span className={style.menuItemText}>委外测序</span>
        </div>
      ),
    },
    {
      key: "3",
      label: (
        <div
          className={style.menuItem}
          onClick={() => handleClick("委外仅分析")}
        >
          <BaseIcon
            icon={"icon-only_analysis"}
            iconClass={style.icon}
          />
          <span className={style.menuItemText}>委外仅分析</span>
        </div>
      ),
    },
  ];

  return (
    <Dropdown
      menu={{ items }}
      trigger={["click"]}
    >
      <BaseButton
        type={"primary"}
        icon={"icon-apply_for1"}
        style={{ marginRight: "10px" }}
      >
        <span>开题</span>
        <UpOutlined />
      </BaseButton>
    </Dropdown>
  );
};

export default Index;
