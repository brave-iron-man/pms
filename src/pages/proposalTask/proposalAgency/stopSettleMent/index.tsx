import React, { useState } from "react";
import { BaseModal, BaseButton } from "@/uiComponents";
import { message, Input } from "antd";
import request from "@/server";

interface IProps {
  buttonIcon?: string;
  buttonType: string;
  buttonName: string;
  modalTitle: string;
  modalTitleIcon?: string;
  modalText: string;
  requestUrl: string;
  selectedKeys: string[];
  operateText: string;
  resetKeys?: () => void;
  refreshList?: () => void;
}

const Index: React.FC<IProps> = (props) => {
  const {
    selectedKeys,
    resetKeys,
    refreshList,
    buttonIcon,
    buttonType,
    buttonName,
    modalTitle,
    modalTitleIcon,
    requestUrl,
    operateText,
    modalText,
  } = props;

  const [open, setOpen] = useState(false);
  const [inputData, setInputData] = useState<string>();
  const openModal = () => {
    if (selectedKeys.length !== 1) {
      message.warning("请选择一条要操作的数据");
      return;
    }
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      const res = await request.post(requestUrl, {
        id: selectedKeys[0],
        remark: inputData,
      });
      const { status, msg } = res;
      if (status.value === 200) {
        message.success(operateText + "成功");
        refreshList?.();
        resetKeys?.();
        setOpen(false);
      } else {
        message.error(msg ? msg : operateText + "失败");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ display: "inline-block", marginRight: "10px" }}>
      <BaseButton
        type={buttonType as any}
        icon={buttonIcon}
        onClick={openModal}
      >
        {buttonName}
      </BaseButton>
      <BaseModal
        open={open}
        title={modalTitle}
        titleIcon={modalTitleIcon}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        <div>{modalText}</div>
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
