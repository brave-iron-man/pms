import React, { useState } from "react";
import { BaseModal, BaseButton } from "@/uiComponents";
import { message, Checkbox, Radio, RadioChangeEvent } from "antd";
import request, { apiMap } from "@/server";
import style from "./index.module.scss";

interface IProps {
  selectedKeys: string[];
  resetKeys?: () => void;
  refreshList?: () => void;
  type: "a" | "b" | "c";
}

const options = [
  { label: "百度网盘", value: "2" },
  { label: "TOS", value: "3" },
  { label: "硬盘拷贝", value: "4" },
  { label: "其他", value: "5" },
];

const platformOptions = [{ label: "云平台", value: "1" }, ...options];

const Index: React.FC<IProps> = (props) => {
  const { selectedKeys, resetKeys, refreshList, type } = props;

  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<string[]>([]);
  const [originValue, setOriginValue] = useState<string>();
  const openModal = () => {
    if (selectedKeys.length !== 1) {
      message.warning("请选择一条数据进行操作");
      return;
    }
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      if (type !== "c" && values.length < 1) {
        message.warning("请选择分析结果交付方式");
        return;
      }
      if (!originValue) {
        message.warning("请选择原始交付方式");
        return;
      }
      const res = await request.post(apiMap.allDelivery, {
        ids: selectedKeys,
        datas: {
          result: values.join(";"),
          data: originValue,
        },
      });
      const { status, data } = res;
      if (status.value === 200) {
        message.success("交付成功");
        refreshList?.();
        resetKeys?.();
        setOpen(false);
      } else {
        message.success(data.msg);
      }
    } catch (err: any) {
      console.log(err.message);
    }
  };

  const platformChange = (datas: string[]) => {
    if (datas.length > 2) {
      message.warning("最多只能选择两个平台");
      return;
    }
    setValues(datas);
  };

  const radioChange = (e: RadioChangeEvent) => {
    setOriginValue(e.target.value);
  };

  return (
    <div className={style.modalBox}>
      <BaseButton
        type={"cancel"}
        icon={"icon-delivery"}
        onClick={openModal}
      >
        全部交付
      </BaseButton>
      <BaseModal
        open={open}
        width={600}
        title={"数据释放方式"}
        titleIcon={"icon-result_delivery"}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        {type !== "c" && (
          <div className={style.wraper}>
            <div className={style.header}>
              分析结果交付方式，仅支持{type === "a" ? "两种" : "1种"}交付方式
            </div>
            <div className={style.content}>
              <Checkbox.Group
                options={type === "a" ? platformOptions : options}
                value={values}
                onChange={platformChange}
              />
            </div>
          </div>
        )}

        <div className={type !== "c" ? style.originDelivery : style.wraper}>
          <div className={style.header}>原始交付方式，仅支持1种交付方式</div>
          <div className={style.content}>
            <Radio.Group
              options={options}
              value={originValue}
              onChange={radioChange}
            />
          </div>
        </div>
      </BaseModal>
    </div>
  );
};

export default Index;
