import { getColumnSearchProps } from "@/utils/table";
import { tabsStore, analyzeManageStore } from "@/stores";

const PAGE_MAP: ObjType = {
  0: "transcriptome",
  1: "microbiome",
  2: "metagenomeMetatranscriptome",
  3: "macroVirus",
  4: "singleCell",
  5: "epigenetic",
  6: "BSA",
  7: "associationAnalysis",
  8: "animalPlantGroupEvolution",
  9: "animalPlantAmplicon",
  10: "animalPlantGeneMap",
  11: "metabolism",
  12: "protein",
};

export const columns: any = (
  tab: 1 | 2,
  listData: ObjType,
  setParams: (params: ObjType) => void
) => {
  const { addTabKeys } = tabsStore;
  const { setGroupTableDetail } = analyzeManageStore;

  return [
    {
      title: "序号",
      fixed: "left",
      width: 50,
      align: "center",
      render: (_: number, __: any, index: number) =>
        listData?.size! * (listData?.current! - 1) + index + 1,
    },
    {
      title: "订单编号",
      dataIndex: "sample_bath",
      fixed: "left",
      sorter: true,
      width: 160,
      ...getColumnSearchProps("sample_bath", "订单编号", setParams),
      render: (data: string, record: ObjType) => (
        <a
          onClick={(e) => {
            e.preventDefault();
            setGroupTableDetail(PAGE_MAP[record.type.value], {
              id: record.id,
              tab: tab,
              type: record.type.value,
            });
            setTimeout(() => {
              addTabKeys(PAGE_MAP[record.type.value]);
            });
          }}
        >
          {data}
        </a>
      ),
    },
    {
      title: "分组表状态",
      dataIndex: "check_status",
      width: 150,
      sorter: true,
      render: (data: ObjType) => data?.label,
    },
    {
      title: "分组表类型",
      dataIndex: "type",
      width: 150,
      sorter: true,
      render: (data: ObjType) => data?.label,
    },
    {
      title: "审核类型",
      dataIndex: "order_type",
      width: 150,
      sorter: true,
      render: (data: ObjType) => data?.label,
    },
    {
      title: "入库单号",
      sorter: true,
      dataIndex: "storage_code",
      width: 140,
      ...getColumnSearchProps("storage_code", "入库单号", setParams),
    },
    {
      title: "开题单号",
      sorter: true,
      dataIndex: "contract_code",
      width: 140,
      ...getColumnSearchProps("contract_code", "开题单号", setParams),
    },
    {
      title: "子项目编号",
      sorter: true,
      dataIndex: "project_code",
      width: 140,
      ...getColumnSearchProps("project_code", "子项目编号", setParams),
    },
    {
      title: "客户姓名",
      sorter: true,
      dataIndex: "customer_name",
      width: 160,
      ...getColumnSearchProps("customer_name", "客户姓名", setParams),
    },
    {
      title: "销售姓名",
      sorter: true,
      dataIndex: "sale_name",
      width: 120,
      ...getColumnSearchProps("sale_name", "销售姓名", setParams),
    },
    {
      title: "销售部门",
      sorter: true,
      dataIndex: "contract_code",
      width: 140,
    },
    {
      title: "产品线",
      sorter: true,
      dataIndex: "product_line_name_cn",
      width: 260,
      ...getColumnSearchProps("product_line_name_cn", "产品线", setParams),
    },
    {
      title: "操作人员",
      sorter: true,
      dataIndex: "update_username",
      width: 160,
    },
    {
      title: "备注",
      sorter: true,
      dataIndex: tab === 1 ? "remark" : "check_remark",
      width: 160,
    },
    {
      title: "操作时间",
      sorter: true,
      dataIndex: "update_time",
      width: 160,
    },
  ];
};
