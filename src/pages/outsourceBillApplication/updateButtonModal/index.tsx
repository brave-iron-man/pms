import React, { useEffect, useState } from "react";
import { BaseModal, BaseButton } from "@/uiComponents";
import { message, Input, Form, Select } from "antd";
import request, { apiMap } from "@/server";

interface IProps {
  selectedRows?: ObjType[];
  selectedKeys: string[];
  resetKeys?: () => void;
  refreshList?: () => void;
}

const Index: React.FC<IProps> = (props) => {
  const { selectedRows, selectedKeys, resetKeys, refreshList } = props;
  const [form] = Form.useForm();
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<ObjType[]>([]);
  const openModal = () => {
    if (selectedKeys.length < 1) {
      message.warning("请选择要操作的数据");
      return;
    }
    setOpen(true);
  };

  const handleOk = async () => {
    try {
      const formData = await form.validateFields();
      const res = await request.post(apiMap.changeOutsourceStatement, {
        ids: selectedKeys,
        datas: formData,
      });
      const { status, msg } = res;
      if (status.value === 200) {
        message.success("变更成功");
        refreshList?.();
        resetKeys?.();
        setOpen(false);
      } else {
        message.error(msg);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const getOptions = async () => {
    try {
      const { data, status } = await request.post(apiMap.outsourceUnitList, {
        page: 1,
        page_size: 10000,
        data_params: {
          m_outsource: {},
        },
      });
      if (status.value === 200) {
        const optionsData = data.result.map((item: ObjType) => {
          return {
            label: item.m_outsource.name_cn,
            value: item.m_outsource.id,
          };
        });
        setOptions(optionsData);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (open && selectedRows?.length) {
      getOptions();
      form.setFieldsValue({
        outsource_amount: selectedRows?.[0].outsource_amount,
        outsource_id: selectedRows?.[0].outsource_id,
      });
    }
  }, [open, selectedRows]);

  return (
    <div style={{ display: "inline-block", marginRight: "10px" }}>
      <BaseButton
        type={"cancel"}
        icon={"icon-revamp-copy"}
        onClick={openModal}
      >
        变更
      </BaseButton>

      <BaseModal
        open={open}
        title={"委外对账单变更"}
        titleIcon={"icon-revamp-copy"}
        onCancel={() => setOpen(false)}
        onOk={handleOk}
        afterClose={() => form.resetFields()}
      >
        <Form
          layout="vertical"
          form={form}
        >
          <Form.Item
            label="委外金额"
            name="outsource_amount"
          >
            <Input placeholder="请输入委外金额" />
          </Form.Item>

          <Form.Item
            label="委外单位"
            name="outsource_id"
          >
            <Select
              placeholder="请选择委外单位"
              options={options}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>

          <Form.Item
            label="备注"
            name="remark"
          >
            <Input.TextArea placeholder="请输入备注" />
          </Form.Item>
        </Form>
      </BaseModal>
    </div>
  );
};

export default Index;
