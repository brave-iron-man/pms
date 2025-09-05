import React, { useState } from "react";
import { BaseModal, BaseButton } from "@/uiComponents";
import { message, Input } from "antd";
import request, { apiMap } from "@/server";

interface IProps {
  selectedKeys: string[];
  resetKeys?: () => void;
  refreshList?: () => void;
}

const Index: React.FC<IProps> = (props) => {
  const { selectedKeys, resetKeys, refreshList } = props;

  const [open, setOpen] = useState(false);
  const [inputData, setInputData] = useState<string>();
  const openModal = () => {
    if (selectedKeys.length < 1) {
      message.warning("请选择要操作的数据");
      return;
    }
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      const res = await request.post(apiMap.addLink, {
        ids: selectedKeys,
        datas: {
          link: inputData,
        },
      });
      const { status } = res;
      if (status.value === 200) {
        refreshList?.();
        resetKeys?.();
        setOpen(false);
      } else {
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ display: "inline-block", marginRight: "10px" }}>
      <BaseButton
        type={"cancel"}
        icon={"icon-add_link"}
        onClick={openModal}
      >
        添加链接
      </BaseButton>
      <BaseModal
        open={open}
        title={"请添加数据链接"}
        titleIcon={"icon-b_geturl"}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        <Input.TextArea
          placeholder="请输入数据链接"
          style={{ marginTop: "10px" }}
          onChange={(e) => setInputData(e.target.value)}
        />
      </BaseModal>
    </div>
  );
};

export default Index;
