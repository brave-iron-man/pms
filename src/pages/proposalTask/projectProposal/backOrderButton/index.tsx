import React, { useState } from "react";
import { BaseModal, BaseButton } from "@/uiComponents";
import { message, Input } from "antd";
import request, { apiMap } from "@/server";

interface IProps {
  selectedKeys: string[];
  resetKeys?: () => void;
  refreshList?: () => void;
  requestUrl: string;
}

const Index: React.FC<IProps> = (props) => {
  const { selectedKeys, resetKeys, refreshList, requestUrl } = props;

  const [open, setOpen] = useState(false);
  const [inputData, setInputData] = useState<string>();
  const openModal = () => {
    if (selectedKeys.length < 1) {
      message.warning("请选择数据！");
      return;
    }
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      const res = await request.post(requestUrl, {
        ids: selectedKeys,
        remark: inputData,
      });
      const { status } = res;
      if (status.value === 200) {
        message.success("成功");
        refreshList?.();
        resetKeys?.();
        setOpen(false);
      } else {
        message.error("失败");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ display: "inline-block", marginRight: "10px" }}>
      <BaseButton
        type={"danger"}
        icon={"icon-back2"}
        onClick={openModal}
      >
        退回
      </BaseButton>
      <BaseModal
        open={open}
        title={"退回"}
        titleIcon={"icon-r_back"}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        <div>确定要把订单退回到项目订单页面吗？</div>
        <Input.TextArea
          placeholder="请输入备注"
          style={{ marginTop: "10px" }}
          onChange={(e) => setInputData(e.target.value)}
        />
      </BaseModal>
    </div>
  );
};

export default Index;
