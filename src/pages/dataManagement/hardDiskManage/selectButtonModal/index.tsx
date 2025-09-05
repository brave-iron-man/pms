import React, { useState } from "react";
import { BaseModal, BaseButton } from "@/uiComponents";
import { message, Select } from "antd";
import request from "@/server";

interface LabelType {
  label: string;
  value: string | number;
}

interface IProps {
  buttonIcon?: string;
  buttonType: string;
  buttonName: string;
  modalTitle: string;
  modalTitleIcon?: string;
  modalText?: string;
  requestUrl: string;
  selectedKeys: string[];
  operateText: string;
  options: LabelType[];
  fields: string;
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
    fields,
    options,
  } = props;

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<string>();
  const openModal = () => {
    if (selectedKeys.length < 1) {
      message.warning("请选择要操作的数据");
      return;
    }
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      if (!value) {
        message.warning("数据不能为空!");
        return;
      }
      const res = await request.post(requestUrl, {
        ids: selectedKeys,
        datas: {
          [fields]: value,
        },
      });
      const { status } = res;
      if (status.value === 200) {
        message.success(operateText + "成功");
        refreshList?.();
        resetKeys?.();
        setOpen(false);
      } else {
        message.error(operateText + "失败");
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
        {modalText && <span>{modalText}</span>}
        <Select
          value={value}
          options={options}
          style={{ width: "200px", margin: "0 10px" }}
          onChange={(data) => setValue(data)}
        />
      </BaseModal>
    </div>
  );
};

export default Index;
