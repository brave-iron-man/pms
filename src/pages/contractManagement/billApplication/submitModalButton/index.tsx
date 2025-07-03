import React, { useState } from "react";
import { BaseModal, BaseButton } from "@/uiComponents";
import { message, Input } from "antd";

interface IProps {
  selectedKeys: string[];
  resetKeys?: () => void;
  refreshList?: () => void;
}

const Index: React.FC<IProps> = (props) => {
  const { selectedKeys, resetKeys, refreshList } = props;
  const [open, setOpen] = useState(false);

  const openModal = () => {
    if (selectedKeys.length < 1) {
      message.warning("请选择要操作的数据");
      return;
    }
    setOpen(true);
  };

  const handleSubmit = () => {
    console.log("handleSubmit");
  };

  return (
    <div style={{ display: "inline-block", marginRight: "10px" }}>
      <BaseButton
        type={"cancel"}
        icon={"icon-primer"}
        onClick={openModal}
      >
        提交
      </BaseButton>
      <BaseModal
        open={open}
        title={"提交操作"}
        titleIcon={"icon-primer"}
        onCancel={() => setOpen(false)}
        onOk={handleSubmit}
      >
        <div>确定要把单据提交到下一个页面吗</div>
        <Input.TextArea placeholder="请输入备注" />
      </BaseModal>
    </div>
  );
};

export default Index;
