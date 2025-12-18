import { useState } from "react";
import { Checkbox, message } from "antd";
import { BaseIcon, BaseModal } from "@/uiComponents";

interface IProps {
  options: OptionsType[];
  onChange: (value: string[]) => void;
}

const Index: React.FC<IProps> = (props) => {
  const { options, onChange } = props;
  const [open, setOpen] = useState<boolean>(false);
  const [values, setValues] = useState<string[]>([]);

  const checkboxChange = (value: string[]) => {
    setValues(value);
  };

  const handleOk = () => {
    if (values.length > 5) {
      message.warning("最多选择5个组");
      return;
    }
    if (values.length < 2) {
      message.warning("至少选择2个组");
      return;
    }
    setOpen(false);
    onChange(values);
    setValues([]);
  };

  return (
    <>
      <BaseIcon
        icon={"icon-add_samples"}
        onClick={() => setOpen(true)}
        style={{ width: "20px", height: "20px", cursor: "pointer" }}
      />
      <BaseModal
        title={"新增比较组"}
        width={800}
        open={open}
        onOk={handleOk}
        onCancel={() => setOpen(false)}
      >
        <Checkbox.Group
          value={values}
          options={options}
          onChange={checkboxChange}
        />
      </BaseModal>
    </>
  );
};

export default Index;
