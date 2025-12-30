export const getColumns = (activeKey: string = "0") => {
  const baseColumns =
    // 订单总库+待处理
    activeKey === "0" || activeKey === "1"
      ? [
          {
            title: "返样收费",
            dataIndex: "send_type",
            width: 150,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "保存方式",
            dataIndex: "transport",
            width: 180,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "样品处理类型",
            dataIndex: "return_type",
            width: 150,
            render: (data: ObjType) => data?.label,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "返样类型",
            dataIndex: "return_type",
            width: 150,
            render: (data: ObjType) => data?.label,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          ...(activeKey === "0"
            ? [
                {
                  title: "样品是否归档",
                  dataIndex: "is_archive",
                  width: 150,
                  render: (value: any) => (value === 1 ? "是" : "否"),
                  props: {
                    tableName: "p_archiveinfo",
                    singleSearch: true,
                  },
                },
              ]
            : []),
          {
            title: "原样剩余情况",
            dataIndex: "",
            width: 150,
            props: {
              tableName: "",
              singleSearch: true,
            },
          },
          {
            title: "核酸剩余情况",
            dataIndex: "",
            width: 150,
            props: {
              tableName: "",
              singleSearch: true,
            },
          },
          {
            title: "其他衍生物剩余情况",
            dataIndex: "",
            width: 150,
            props: {
              tableName: "",
              singleSearch: true,
            },
          },
          {
            title: "入库单号",
            dataIndex: "storage_code",
            width: 180,
            props: {
              tableName: "l_sampleorder",
              multiSearch: true,
            },
          },
          {
            title: "开题单号",
            dataIndex: "proposal_codes",
            width: 180,
            props: {
              tableName: "o_ordertask",
              singleSearch: true,
            },
          },
          {
            title: "订单质检结果",
            dataIndex: "",
            width: 120,
            props: {
              tableName: "",
              singleSearch: true,
            },
          },
          {
            title: "客户姓名",
            dataIndex: "customer_name",
            width: 150,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "客户单位",
            dataIndex: "customer_company",
            width: 150,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "课题组",
            dataIndex: "name_cn",
            width: 120,
            props: {
              tableName: "m_group",
              singleSearch: true,
            },
          },
          {
            title: "合同编号",
            dataIndex: "contract_code",
            width: 120,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "样本个数",
            dataIndex: "total_num",
            width: 120,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "返还地址",
            dataIndex: "return_address",
            width: 140,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "返还联系人",
            dataIndex: "return_contact",
            width: 120,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "联系人方式",
            dataIndex: "return_phone",
            width: 120,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          ...(activeKey === "0"
            ? [
                {
                  title: "申请类型",
                  dataIndex: "apply_type",
                  width: 120,
                  render: (value: any) =>
                    value === 1 ? "返样" : value === 2 ? "延期保存" : "",
                  props: {
                    tableName: "p_archiveinfo",
                    singleSearch: true,
                  },
                },
                {
                  title: "申请通过日期",
                  dataIndex: "pass_time",
                  width: 120,
                  props: {
                    tableName: "p_archiveinfo",
                    singleSearch: true,
                  },
                },
              ]
            : []),
          ...(activeKey === "1"
            ? [
                {
                  title: "剩余保存天数",
                  dataIndex: "residue_day",
                  width: 120,
                  props: {
                    tableName: "",
                    singleSearch: true,
                  },
                },
                {
                  title: "总保存天数",
                  dataIndex: "total_day",
                  width: 120,
                  props: {
                    tableName: "",
                    singleSearch: true,
                  },
                },
                {
                  title: "延期最后申请通过时间",
                  dataIndex: "delay_time",
                  width: 160,
                  props: {
                    tableName: "l_sampleorder",
                    showTime: true,
                  },
                },
              ]
            : []),
        ]
      : // 预处理+已处理
        [
          ...(activeKey === "2"
            ? [
                {
                  title: "申请发起时间",
                  dataIndex: "out_time",
                  width: 150,
                  props: {
                    tableName: "p_archiveinfo",
                    singleSearch: true,
                  },
                },
                {
                  title: "申请状态",
                  dataIndex: "apply_status",
                  width: 180,
                  render: (data: ObjType) => data?.label,
                  props: {
                    tableName: "p_archiveinfo",
                    singleSearch: true,
                  },
                },
              ]
            : [
                {
                  title: "处理结果",
                  dataIndex: "",
                  width: 150,
                  props: {
                    tableName: "",
                    singleSearch: true,
                  },
                },
              ]),

          {
            title: "申请类型",
            dataIndex: activeKey === "2" ? "apply_type" : "type",
            width: 150,
            render: (value: any) =>
              value === 1 ? "返样" : value === 2 ? "延期保存" : "",
            props: {
              tableName: activeKey === "2" ? "p_archiveinfo" : "p_relief",
              singleSearch: true,
            },
          },
          {
            title: "返样收费",
            dataIndex: "send_type",
            width: 150,
            render: (data: ObjType) => data?.label,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "保存方式",
            dataIndex: "transport",
            width: 180,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },

          {
            title: "返样类型",
            dataIndex: "return_type",
            width: 150,
            render: (data: ObjType) => data?.label,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "入库单号",
            dataIndex: "storage_code",
            width: 180,
            props: {
              tableName: "l_sampleorder",
              multiSearch: true,
            },
          },
          {
            title: "返样批次号",
            dataIndex: "flow_no",
            width: 180,
            props: {
              tableName: "l_handler",
              singleSearch: true,
            },
          },
          {
            title: "客户姓名",
            dataIndex: "customer_name",
            width: 150,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "客户单位",
            dataIndex: "customer_company",
            width: 150,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "课题组",
            dataIndex: "name_cn",
            width: 120,
            props: {
              tableName: "m_group",
              singleSearch: true,
            },
          },
          {
            title: "合同编号",
            dataIndex: "contract_code",
            width: 120,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "样本个数",
            dataIndex: "total_num",
            width: 120,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "返还地址",
            dataIndex: "return_address",
            width: 140,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "返还联系人",
            dataIndex: "return_contact",
            width: 120,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
          {
            title: "联系人方式",
            dataIndex: "return_phone",
            width: 120,
            props: {
              tableName: "l_sampleorder",
              singleSearch: true,
            },
          },
        ];

  return baseColumns;
};

export const columns = getColumns("0");

export const fieldsMap: Record<string, string> = {
  contractName: "name_cn",
  customerName: "name_cn",
  contactName: "name_cn",
};
