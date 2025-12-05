import React, { useState } from "react";
import { BaseModal, BaseButton } from "@/uiComponents";
import { message, Checkbox } from "antd";
import request, { apiMap } from "@/server";
import style from "./index.module.scss";

interface IProps {
  selectedKeys: string[];
  resetKeys?: () => void;
  refreshList?: () => void;
}

const Index: React.FC<IProps> = (props) => {
  const { selectedKeys, resetKeys, refreshList } = props;

  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<string[]>([]);
  const openModal = () => {
    if (selectedKeys.length < 1) {
      message.warning("请选择要操作的数据");
      return;
    }
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      if (values.length < 1) {
        message.warning("请选择交付方式");
        return;
      }
      const res = await request.post(apiMap.analysisResultDelivery, {
        ids: selectedKeys,
        datas: {
          result: values.join(";"),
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

  return (
    <div className={style.modalBox}>
      <BaseButton
        type={"cancel"}
        icon={"icon-result_delivery"}
        onClick={openModal}
      >
        分析结果交付
      </BaseButton>
      <BaseModal
        open={open}
        width={600}
        title={"分析结果释放方式"}
        titleIcon={"icon-result_delivery"}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
      >
        <div className={style.wraper}>
          <div className={style.header}>
            分析结果交付方式，仅支持两种交付方式
          </div>
          <div className={style.content}>
            <Checkbox.Group
              options={[
                { label: "云平台", value: "1" },
                { label: "百度网盘", value: "2" },
                { label: "TOS", value: "3" },
                { label: "硬盘拷贝", value: "4" },
                { label: "其他", value: "5" },
              ]}
              value={values}
              onChange={platformChange}
            />
          </div>
        </div>
      </BaseModal>
    </div>
  );
};

export default Index;
