import React, { useState } from "react";
import { InputNumber } from "antd";
import { BaseButton, BaseModal } from "@/uiComponents";

interface IProps {
  onChange: (value: number) => void;
}
const Index: React.FC<IProps> = (props) => {
  const { onChange } = props;
  const [open, setOpen] = useState<boolean>(false);
  const [value, setValue] = useState<number>(1);

  const handleOk = () => {
    if (value) {
      onChange(value);
    }
    setOpen(false);
  };

  return (
    <div style={{ display: "inline-block" }}>
      <BaseButton
        type={"primary"}
        icon={"icon-add_groups"}
        style={{ marginRight: "20px" }}
        onClick={() => {
          setOpen(true);
        }}
      >
        添加分组
      </BaseButton>
      <BaseModal
        open={open}
        title={"请选择需要增加的组数"}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        <InputNumber
          style={{ width: "200px" }}
          min={0}
          step={1}
          value={value}
          onChange={(data) => setValue(data as number)}
          placeholder="请输入组数"
        />
      </BaseModal>
    </div>
  );
};

export default Index;
