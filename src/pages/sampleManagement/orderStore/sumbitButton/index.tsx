import React, { useState } from "react";
import { Dropdown, MenuProps } from "antd";
import BaseIcon from "@/uiComponents/icon";
import { getPermission } from "@/utils/tools";
import { BaseButton } from "@/uiComponents";
import { UpOutlined, DownOutlined } from "@ant-design/icons";

interface Props {
  onClick?: (type?: string) => void;
  style?: any;
}

const SubmitButton: React.FC<Props> = props => {
  const { onClick, style } = props;

  const [open, setOpen] = useState(false);

  const defaultSymbolStyle = {
    width: 16,
    height: 16,
    marginRight: 10
  };

  // 构建菜单项
  const menuItems: MenuProps["items"] = [
    {
      text: "返样费",
      onClick: () => onClick?.("返样费"),
      type: "item",
      icon: (
        <BaseIcon
          icon="icon-return_sample1"
          style={{ ...defaultSymbolStyle }}
        />
      )
    },
    {
      text: "样品保管费",
      onClick: () => onClick?.("样品保管费"),
      type: "item",
      icon: <BaseIcon icon="icon-custody" style={{ ...defaultSymbolStyle }} />
    }
  ].map((button, index) => {
    if (button.type === "divider") {
      return { type: "divider" } as any;
    }

    return {
      key: index.toString(),
      label: button.text,
      icon: button.icon,
      onClick: () => {
        button.onClick();
        setOpen(false);
      }
    };
  });

  const menuProps = {
    items: menuItems
  };

  return (
    <Dropdown
      menu={menuProps}
      placement={"bottom"}
      open={open}
      onOpenChange={() => {}}
      trigger={["click"]}
    >
      <BaseButton
        type="success"
        icon="icon-derate"
        onClick={() => setOpen(!open)}
        style={{ ...style }}
        code="pms_sale_sample_list_reduce"
      >
        费用减免申请
        {open ? <UpOutlined /> : <DownOutlined />}
      </BaseButton>
    </Dropdown>
  );
};

export default SubmitButton;
