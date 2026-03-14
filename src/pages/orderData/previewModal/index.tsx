import React, { useEffect, useState } from "react";
import { Modal, Table, message } from "antd";
import printJS from "print-js";
import logo from "@/assets/personalbio_logo.png";
import { BaseButton } from "@/uiComponents";
import IconFontSymbol from "@/components/IconComponent/IconfontSymbol";
import { TitleProps, BorderProps, Props } from "./data";
import { listConfig } from "../config";
import printStyles from "./styles";
import "./index.scss";
import request, { apiMap } from "@/server";

const Title = (props: TitleProps) => {
    return (
        <div className="ant-print-bar">
            <div className="ant-print-title">{props.title}</div>
        </div>
    );
};

const Border = (props: BorderProps) => {
    const { children } = props;
    return <div className="ant-print-border">{children}</div>;
};

const Index = ({ orderId, open, setOpen }: Props) => {
    const [sampleBatch, setSampleBatch] = useState<string>("");
    const [storageCode, setStorageCode] = useState<string>("");
    const [orderType, setOrderType] = useState<number>(0);
    const [detailData, setDetailData] = useState<ObjType>({});

    useEffect(() => {
        open && getOrderListDetail();
    }, [open]);

    // 获取数据
    const getOrderListDetail = async () => {
        const { data, status, msg } = await request.get(apiMap.getOrderListDetail + orderId);
        console.log(data);
        if (status.value === 200) {
            setDetailData(data);
            setSampleBatch(data?.sampleOrderInfo?.sample_bath);
            setStorageCode(data?.sampleOrderInfo?.storage_code);
            setOrderType(data?.sampleOrderInfo?.order_type?.value);
        } else {
            message.error(msg);
        }
    };

    // 打印
    const printChange = () => {
        printJS({
            type: "html",
            scanStyles: false,
            style: printStyles,
            printable: "ant-print-content",
            ignoreElements: ["ant-print-preview", "ant-print-close"],
        });
    };

    const getFieldValue = (values: any) => {
        if (typeof values === "object" && !!values) {
            return values?.label;
        }
        if (typeof values === "string") {
            return values;
        }
        if ([1, -1].includes(values)) {
            return values === 1 ? "是" : "否";
        }
        return values;
    };

    const tableData = (arr: ObjType[], name: string) => {
        if (name === "混样/拆样策略" && arr) {
            return arr.filter((item: ObjType) => item?.mix_type?.value !== 0);
        }
        return arr;
    };

    return (
        <Modal open={open} footer={null} closeIcon={false} className="ant-print-box" width={1200}>
            <div id="ant-print-content">
                <div className="ant-print-header">
                    <img src={logo} className="ant-print-logo"></img>
                    <div className="ant-print-info">
                        <span className="ant-print-type">{listConfig[orderType]?.title}</span>
                        <div>
                            <span className="ant-print-number">{sampleBatch}</span>
                            {storageCode && <span className="ant-print-number">{storageCode}</span>}
                        </div>
                    </div>
                    <div className="ant-print-operate">
                        <BaseButton
                            type="cancel"
                            id="ant-print-preview"
                            onClick={printChange}
                            className="ant-print-btn"
                            icon={<IconFontSymbol icon="icon-print" iconClass={`icon-symbol ant-print-symbol`} />}
                        >
                            打印
                        </BaseButton>
                        <BaseButton
                            type="cancel"
                            id="ant-print-close"
                            className="ant-print-btn"
                            onClick={() => setOpen(false)}
                            icon={
                                <IconFontSymbol icon="icon-cancel_print" iconClass={`icon-symbol ant-print-symbol`} />
                            }
                        >
                            关闭
                        </BaseButton>
                    </div>
                </div>
                {Object.keys(detailData).length > 0 && (
                    <div className="ant-print-section">
                        {listConfig[orderType].modules.map((item: ObjType, index: number) => {
                            return (
                                <div key={index}>
                                    <Title title={item?.moduleTitle} />
                                    <Border>
                                        <div className="ant-print-top">
                                            {item.options.map((data: ObjType, idx: number) => {
                                                const values =
                                                    data?.name === "sub_project_name"
                                                        ? (detailData["projectName"] &&
                                                              detailData["projectName"].name_cn) ||
                                                          ""
                                                        : detailData[data?.tableName][data?.name];
                                                return (
                                                    <div className="ant-print-block" key={idx}>
                                                        <span className="ant-print-label">{data?.label}</span>
                                                        <span className="ant-print-text">{getFieldValue(values)}</span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </Border>
                                </div>
                            );
                        })}
                    </div>
                )}
                {Array.isArray(listConfig[orderType]?.tables) &&
                    listConfig[orderType]?.tables.map((item: ObjType, index: number) => {
                        if (
                            detailData &&
                            detailData[item.tableName] &&
                            detailData[item.tableName].length === 0 &&
                            item.tableName === "samplePrimerInfo"
                        )
                            return null;
                        return (
                            <div className="ant-print-section" key={index}>
                                <Title title={item.tableTitle} />
                                <Border>
                                    <Table
                                        columns={item.columns}
                                        rowKey={"id"}
                                        pagination={false}
                                        dataSource={tableData(detailData[item.tableName], item.tableTitle)}
                                    />
                                </Border>
                            </div>
                        );
                    })}
            </div>
        </Modal>
    );
};

export default Index;
