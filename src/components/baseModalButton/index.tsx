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
  is_remark?: boolean;
  selectedKeys: string[];
  operateText: string;
  inputField?: string;
  otherParams?: ObjType;
  mode?: "single" | "multiple";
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
    inputField,
    is_remark = true,
    otherParams,
    mode = "multiple",
  } = props;

  const [open, setOpen] = useState(false);
  const [inputData, setInputData] = useState<string>();
  const openModal = () => {
    if (selectedKeys.length < 1) {
      message.warning("请选择要操作的数据");
      return;
    }
    if (mode === "single") {
      if (selectedKeys.length > 1) {
        message.warning("只能选择一条数据进行操作");
        return;
      }
    }
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      const res = await request.post(requestUrl, {
        ids: selectedKeys,
        datas: inputField
          ? {
              [inputField as any]: inputData,
              ...otherParams,
            }
          : undefined,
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
        {is_remark && inputField && (
          <Input.TextArea
            placeholder="请输入备注"
            style={{ marginTop: "10px" }}
            onChange={(e) => setInputData(e.target.value)}
          />
        )}
      </BaseModal>
    </div>
  );
};

export default Index;
