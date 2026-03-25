import React, { useEffect, Fragment, useState } from "react";
import { Form, Input, message } from "antd";
import { Drawer, BaseButton, BaseModal } from "@/uiComponents";
import Editor from "@/components/editor";
import MultiEmailInput from "@/components/multiEmailInput";
import FilesLocalUpload from "@/components/filesLocalUpload";
import request, { apiMap } from "@/server";
import { tabsStore } from "@/stores";

interface Props {
  ids: string[];
  selectedRows: ObjType[];
  content?: string | React.ReactNode;
  title?: string;
  okText?: string;
  proposalType?: number;
  productlineCode?: string;
  isNeedSubmitButton?: boolean;
  getSubmitData?: () => ObjType;
  list?: () => void;
}

const Index = ({
  ids,
  getSubmitData,
  selectedRows,
  isNeedSubmitButton = true,
  title = "提交并发送",
  okText = "提交并发送",
  list,
}: Props) => {
  const [form] = Form.useForm();
  const [emailRestValue, setEmailRestValue] = useState<Record<string, any>>({});
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);

  // 获取开题单邮件信息
  const getProposalEmailInfo = async () => {
    const { data, status, msg } = await request.post(
      apiMap.getReleaseEmailInfo,
      {
        id: ids[0],
      },
    );
    if (status.value === 200) {
      listmodel(data);
    } else {
      message.error(msg);
    }
  };

  const openModal = () => {
    if (ids.length !== 1) {
      message.warning("请选择一条数据！");
      return;
    }
    const value = selectedRows[0];
    if (!value.data_type?.label && !value.result_type?.label) {
      message.warning("请选择正确的数据！");
      return;
    }
    setOpen(true);
  };

  // 获取邮件模版列表
  const listmodel = async (proposalData: ObjType) => {
    const platform = "PMS数据释放";
    const { data, status, msg }: any = await request.post(apiMap.listmodel, {
      page: 1,
      page_size: 10000,
      platform,
    });

    if (status.value === 200) {
      let targetData = "";
      if (selectedRows[0]?.content.label === "分析结果") {
        targetData = "分析结果" + `（${selectedRows[0].result_type.label}）`;
      } else {
        targetData = "原始数据" + `（${selectedRows[0].data_type.label}）`;
      }

      if (targetData) {
        const obj = data.result.find((item: ObjType) =>
          item.model_name.includes(targetData),
        );
        getEmailPreview(obj?.id, proposalData);
      } else {
        message.warning("缺少产品线或产品线不对！");
      }
    } else {
      message.error(msg);
    }
  };
  // 获取模板数据
  const getEmailPreview = async (emailId: string, proposalData: ObjType) => {
    const { data, status, msg }: any = await request.get(
      apiMap.emailPreview + emailId,
    );
    if (status.value === 200) {
      const {
        send_to,
        send_cc,
        email_subject,
        content,
        tos_token,
        link,
        ...rest
      } = data;

      form.setFieldsValue({
        send_to: send_to.replace(
          "{{customer_email}}",
          proposalData.customer_email,
        ),
        send_cc: send_cc
          .replace("{{sale_email}}", proposalData.sale_email)
          .replace("{{public_email}}", proposalData.public_email),
        email_subject: email_subject
          .replace("{{project_name}}", proposalData.project_name)
          .replace("{{contract_code}}", proposalData.contract_code)
          .replace("{{customer_name}}", proposalData.customer_name)
          .replace("{{customer_unit}}", proposalData.customer_unit)
          .replace("{{contract_num}}", proposalData.contract_num),
        content: content
          .replace("{{customer_name}}", proposalData.customer_name)
          .replace("{{contract_num}}", proposalData.contract_num)
          .replace("{{product_name}}", proposalData.product_name)
          .replace("{{sample_num}}", proposalData.sample_num)
          .replace("{{public_email}}", proposalData.public_email)
          .replace("{{task_code}}", proposalData.task_code)
          .replace("{{date}}", proposalData.date)
          .replace("{{tos_token}}", proposalData.tos_token)
          .replace("{{link}}", proposalData.link)
          .replace("{{expire_time}}", proposalData.expire_time)
          .replace("{{release_time}}", proposalData.release_time)
          .replace("{{cloud_auth}}", proposalData.cloud_auth),
      });
      setEmailRestValue(rest);
    } else {
      message.error(msg);
    }
  };

  // 提交接口
  const submitProposal = async (remark: string) => {
    const { status, msg } = await request.post(apiMap.submitProposal, {
      ...getSubmitData?.(),
      remark,
    });
    if (status.value === 200) {
      sendProposal();
      setIsSubmit(true);
    } else {
      message.success(msg);
    }
  };

  // 发送邮件接口
  const sendProposal = async () => {
    const { fileInfo, ...rest } = await form.validateFields();
    const formData: ObjType = new FormData();
    formData.append("id", ids[0]);
    formData.append(
      "emailModel",
      JSON.stringify({
        ...rest,
        ...emailRestValue,
      }),
    );
    if (fileInfo?.length) {
      fileInfo.forEach((file: any) => {
        formData.append("files", file);
      });
    }
    // 发送接口
    const { status, msg } = await request.post(
      apiMap.datamanageEmailSend,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      },
    );
    if (status.value === 200) {
      message.success("发送成功！");
      list?.();
      setOpen(false);
    } else {
      message.error(msg);
    }
  };

  // 发送邮件
  const validatorChange = () => {
    sendProposal();
  };

  useEffect(() => {
    if (open) {
      getProposalEmailInfo();
    }
  }, [open]);

  return (
    <Fragment>
      <BaseButton
        icon={"icon-generate"}
        type={"cancel"}
        onClick={openModal}
        style={{ marginRight: "10px" }}
      >
        提交
      </BaseButton>
      <BaseModal
        width={1200}
        title={title}
        okText={okText}
        open={open}
        onCancel={() => setOpen(false)}
        onOk={validatorChange}
      >
        <BaseButton
          type={"cancel"}
          onClick={getProposalEmailInfo}
          style={{ margin: "10px 10px 10px 0" }}
        >
          刷新
        </BaseButton>
        <Form
          form={form}
          colon={false}
          clearOnDestroy={true}
        >
          <Form.Item
            label="收件人"
            name="send_to"
            labelAlign="left"
            labelCol={{ span: 2 }}
            valuePropName="emailValue"
            rules={[
              {
                required: true,
                message: "请填写收件人",
              },
            ]}
          >
            <MultiEmailInput
              isStar={false}
              labelStyle={{ marginRight: 0 }}
              boxStyle={{ marginBottom: 0 }}
            />
          </Form.Item>
          <Form.Item
            label="抄送人"
            name="send_cc"
            labelAlign="left"
            labelCol={{ span: 2 }}
            valuePropName="emailValue"
            rules={[
              {
                required: true,
                message: "请填写抄送人",
              },
            ]}
          >
            <MultiEmailInput
              isStar={false}
              labelStyle={{ marginRight: 0 }}
              boxStyle={{ marginBottom: 0 }}
            />
          </Form.Item>
          <Form.Item
            label="邮件主题"
            name="email_subject"
            labelAlign="left"
            labelCol={{ span: 2 }}
            wrapperCol={{ span: 12 }}
            rules={[
              {
                required: true,
                message: "请填写邮件主题",
              },
            ]}
          >
            <Input placeholder="请填写邮件主题" />
          </Form.Item>
          <Form.Item
            name="content"
            valuePropName="defaultHtml"
            rules={[
              {
                required: true,
                message: "请填写邮件内容",
              },
            ]}
          >
            <Editor
              form={form}
              formKey="content"
            />
          </Form.Item>
          <Form.Item
            label="添加附件"
            name="fileInfo"
            valuePropName="fileInfo"
            labelAlign="left"
            labelCol={{ span: 2 }}
            wrapperCol={{ span: 22 }}
          >
            <FilesLocalUpload />
          </Form.Item>
        </Form>
      </BaseModal>
    </Fragment>
  );
};
export default Index;
