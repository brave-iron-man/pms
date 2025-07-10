import { message } from "antd";
import request, { apiMap } from "@/server";

// 所有下载
interface DownloadChange {
    api: string;
    databaseTable: string; // 选中数据的数据库表
    ids: React.Key[]; // 选中数据的id
    id_key?: string; // 选中数据的id字段，默认是id
    filename?: string; // 文件名称-主要是针对流文件下载
    requestParams: Record<string, any>; // 筛选参数
    pagination?: Record<string, any>; // 分页参数
}

export const downloadChange = ({
    api,
    ids,
    databaseTable,
    requestParams,
    id_key = "id",
    pagination = {
        page: 1,
        page_size: 10000,
    },
}: DownloadChange) => {
    return async () => {
        const data_params = JSON.parse(JSON.stringify(requestParams));
        if (ids.length) {
            data_params[databaseTable] = {
                ...data_params[databaseTable],
                [id_key]: {
                    values: ids,
                    is_precision: -1,
                    is_null: -1,
                },
            };
        }

        const { data, status, msg }: any = await request.post(api, { ...pagination, data_params });
        if (status.value === 200) {
            message.success("下载成功！");
            location.href = data.url;
        } else {
            message.error(msg);
        }
    };
};

// 对账单预览
interface ViewStatement {
    ids: React.Key[];
    isOpen?: boolean;
}
export const viewStatement = async ({
    ids = [],
    isOpen = false,
}: ViewStatement) => {
    const { data, status, msg } = await request.post(apiMap.viewStatement, { ids });
    if (status.value === 200) {
        if (isOpen) {
            const origin = import.meta.env.VITE_WEBSITE_BASE_URL;
            window.open(`${origin}/report/bill?id=${data.record_id}`, "_blank");
        }
    } else {
        message.error(msg)
    }
    return {
        id: data.record_id,
        status: status.value,
    }
};