import { useState } from "react";
import { Checkbox, Input, message } from "antd";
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
    if (values.length < 3) {
      message.warning("比较组必须大于等于3个！");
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
        <div
          style={{ display: "flex", alignItems: "center", marginTop: "20px" }}
        >
          <span>预览比较组</span>
          <Input
            style={{ width: "300px", marginLeft: "20px" }}
            value={values.join(";")}
            disabled
          />
        </div>
      </BaseModal>
    </>
  );
};

export default Index;
