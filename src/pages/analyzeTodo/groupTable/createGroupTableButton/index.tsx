import { useEffect, useState } from "react";
import { Form, Input, message, Select } from "antd";
import { BaseButton, BaseModal } from "@/uiComponents";
import request, { apiMap } from "@/server";
import StorageCodesModal from "./storageCodesModal";

const groupTypeOptions = [
  { label: "转录组分组表", value: 0 },
  { label: "微生物多样性分组表", value: 1 },
  { label: "宏基因组宏转录组分组表", value: 2 },
  { label: "宏病毒组", value: 3 },
  { label: "单细胞组", value: 4 },
  { label: "表观分组表", value: 5 },
  { label: "BSA", value: 6 },
  { label: "关联分析组", value: 7 },
  { label: "动物植物组进化", value: 8 },
  { label: "动植物基因组扩增子分组表", value: 9 },
  { label: "动植物基因组图谱分组表", value: 10 },
  { label: "代谢分组表", value: 11 },
  { label: "蛋白分组表", value: 12 },
];

interface IProps {
  refreshList: (params: ObjType) => void;
  params: ObjType;
}
const CreateGroupTableButton: React.FC<IProps> = ({ refreshList, params }) => {
  const [form] = Form.useForm();
  const [visible, setVisible] = useState<boolean>(false);
  const [id, setId] = useState<string>();
  const isCloud = Form.useWatch("is_cloud", form);
  const [count, setCount] = useState<number>(0);
  const [cloudSystemOptions, setCloudSystemOptions] = useState<OptionsType[]>();

  const handleOk = async () => {
    try {
      const { storage_code, ...values } = await form.validateFields();
      const { data, status } = await request.post(apiMap.saveGroupOrder, {
        id: id,
        ...values,
      });
      if (status.value === 200) {
        message.success("创建成功！");
        refreshList(params);
        setVisible(false);
      } else {
        message.error("创建失败！");
      }
    } catch (errorInfo) {
      console.log("Failed:", errorInfo);
    }
  };

  const storageChange = (value: string, info?: ObjType) => {
    setId(info?.id);
    form.setFieldsValue({
      name_cn: info?.name_cn,
    });
  };

  const getCloudSystemOptions = async () => {
    try {
      const { data } = await request.post(apiMap.cloudSystemList, {
        datas: {
          type: "proposal_cloud_system",
        },
      });

      if (data.s_dict) {
        const cloudSystemOptions = data.s_dict
          .slice(1)
          .map((item: ObjType) => ({
            label: item.label,
            value: item.label,
          }));
        setCloudSystemOptions(cloudSystemOptions);
      }
    } catch (error) {
      message.error("获取云平台系统列表失败");
    }
  };

  const getCreatedNum = async () => {
    try {
      const { code, data } = await request.get(apiMap.getGroupOrderNum + id);
      if (code === 200) {
        setCount(data.count);
      }
    } catch (error) {
      message.error("获取已创建分组表数量失败");
    }
  };

  useEffect(() => {
    if (visible) {
      getCloudSystemOptions();
    }
  }, [visible]);

  useEffect(() => {
    if (id) {
      getCreatedNum();
    }
  }, [id]);

  return (
    <>
      <BaseButton
        type="primary"
        style={{ marginRight: "10px" }}
        onClick={() => {
          setVisible(true);
        }}
      >
        创建分组表
      </BaseButton>
      <BaseModal
        open={visible}
        title={"新建分组表"}
        onCancel={() => {
          setVisible(false);
        }}
        onOk={handleOk}
      >
        <Form
          layout="vertical"
          form={form}
        >
          <Form.Item
            label={"入库单号"}
            name="storage_code"
            rules={[{ required: true, message: "请选择入库单号" }]}
          >
            <StorageCodesModal onChange={storageChange} />
          </Form.Item>
          <Form.Item
            label={"产品名称"}
            name={"name_cn"}
          >
            <Input
              placeholder={"自动带出"}
              disabled
            />
          </Form.Item>
          <Form.Item
            label={"分组表类型"}
            name="type"
            rules={[{ required: true, message: "请选择分组表类型" }]}
          >
            <Select
              options={groupTypeOptions}
              placeholder={"请选择分组表类型"}
            />
          </Form.Item>
          <Form.Item
            label={"是否上云"}
            name="is_cloud"
            rules={[{ required: true, message: "请选择是否上云" }]}
          >
            <Select
              placeholder={"请选择是否上云"}
              options={[
                { label: "是", value: 1 },
                { label: "否", value: -1 },
              ]}
            />
          </Form.Item>

          {isCloud === 1 && (
            <Form.Item
              label="云平台系统"
              name={"cloud_system"}
              rules={[{ required: true, message: "请输入云平台系统" }]}
            >
              <Select
                options={cloudSystemOptions}
                placeholder={"请选择云平台系统"}
              />
            </Form.Item>
          )}

          <div>已创建分组表数量：{count}</div>
        </Form>
      </BaseModal>
    </>
  );
};

export default CreateGroupTableButton;
