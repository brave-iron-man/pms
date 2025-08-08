import React, { useEffect, useRef } from 'react';
import { Upload, Tooltip } from 'antd';
import { SyncOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { RcFile } from 'antd/es/upload';
import * as XLSX from 'xlsx';
import { BaseModal, BaseButton } from '@/uiComponents';
import request, { apiMap } from '@/server';

import { createUniver, LocaleType, mergeLocales } from '@univerjs/presets';
import { UniverSheetsCorePreset } from '@univerjs/preset-sheets-core';
import UniverPresetSheetsCoreZhCN from '@univerjs/preset-sheets-core/locales/zh-CN';
import { UniverSheetsFilterPreset } from '@univerjs/preset-sheets-filter';
import UniverPresetSheetsFilterZhCN from '@univerjs/preset-sheets-filter/locales/zh-CN';
import { UniverSheetsSortPreset } from '@univerjs/preset-sheets-sort';
import UniverPresetSheetsSortZhCN from '@univerjs/preset-sheets-sort/locales/zh-CN';
import { UniverSheetsFindReplacePreset } from '@univerjs/preset-sheets-find-replace';
import UniverPresetSheetsFindReplaceZhCN from '@univerjs/preset-sheets-find-replace/locales/zh-CN';
import '@univerjs/preset-sheets-core/lib/index.css';
import '@univerjs/preset-sheets-filter/lib/index.css';
import '@univerjs/preset-sheets-sort/lib/index.css';
import '@univerjs/preset-sheets-find-replace/lib/index.css';
import { message } from 'antd';

const filesType = ['xls', 'xlsx'];
interface Props {
    open?: boolean;
    setOpen?: (open: boolean) => void;
    columns?: ObjType[];
    requestParams?: ObjType;
    partialFields?: string[]; // 部分字段-有时接口可能不需要保存所有字段
    list?: () => void;
}
const Index = ({ open = false, setOpen, columns = [], requestParams = {}, partialFields = [], list }: Props) => {
    const univerRef = useRef<any>();
    useEffect(() => {
        const { univer, univerAPI } = createUniver({
            locale: LocaleType.ZH_CN,
            locales: {
                [LocaleType.ZH_CN]: mergeLocales(
                    UniverPresetSheetsCoreZhCN,
                    UniverPresetSheetsFilterZhCN,
                    UniverPresetSheetsSortZhCN,
                    UniverPresetSheetsFindReplaceZhCN
                ),
            },
            presets: [
                UniverSheetsCorePreset({
                    container: 'univer-excel',
                    // header: false,
                    // toolbar: false,
                    // contextMenu: false,
                    footer: false,
                }),
                UniverSheetsFilterPreset(),
                UniverSheetsSortPreset(),
                UniverSheetsFindReplacePreset(),
            ],
        });
        univerAPI.createWorkbook({});
        univerRef.current = univerAPI;
    }, []);

    useEffect(() => {
        open && getExcelData();
    }, [open]);

    const getExcelData = async () => {};

    const initData = () => {
        const fWorkbook = univerRef.current.getActiveWorkbook();
        const fWorksheet = fWorkbook.getActiveSheet();
        console.log(fWorkbook);
        console.log(fWorksheet);
        console.log(fWorksheet.getLastColumn());
        console.log(fWorksheet.getLastColumns());
        console.log(fWorksheet.getMaxColumns());
        // if (fWorksheet.getMaxColumns() < 21) {
        //     fWorksheet.setColumnCount(21);
        // }

        // if (fWorksheet.getMaxRows() < 2) {
        //     fWorksheet.setRowCount(2);
        // }
        // 获取 A1 单元格的范围：
        const fRange = fWorksheet.getRange(0, 0, 20, 20);

        fRange.setValues({
            0: {
                0: 1,
                1: 2,
                2: 3,
            },
            1: {
                0: 1,
                1: 2,
                2: 3,
            },
        });
    };

    // 图片上传前
    const beforeUpload = (file: RcFile, FileList: RcFile[]) => {
        const arr = file.name.split('.');
        if (!(arr.length === 2 && filesType.includes(arr[1]))) {
            message.warning(file.name + '文件格式不正确！');
            return false;
        }
        return true;
    };

    // 自定义antd图片上传
    const customRequest = ({ file }: ObjType) => {
        const reader = new FileReader();

        reader.onload = (e: any) => {
            const bstr = e.target.result;
            const wb = XLSX.read(bstr, { type: 'binary' });
            const wsname = wb.SheetNames[0]; // 获取第一个工作表的名称
            const ws = wb.Sheets[wsname]; // 获取工作表数据
            const data = XLSX.utils.sheet_to_json(ws, { header: 1 }); // 转换为JSON数组，header: 1 表示第一行是标题行
            const fWorkbook = univerRef.current.getActiveWorkbook();
            const fWorksheet = fWorkbook.getActiveSheet();
            console.log(data);
            if (data.length > 0) {
                const rowCount = data.length;
                const columnCount = Math.max(...data.map((item: any) => item.length));
                fWorksheet.setRowCount(rowCount);
                fWorksheet.setColumnCount(columnCount);
                const fRange = fWorksheet.getRange(0, 0, rowCount, columnCount);
                const row: ObjType = {};
                data.forEach((item: any, i: number) => {
                    row[i] = {};
                    item.forEach((subItem: any, j: number) => {
                        row[i][j] = subItem;
                    });
                });
                fRange.setValues(row);
            }
        };
        reader.readAsArrayBuffer(file);
    };

    // 导出数据
    const exportChange = async () => {
        const fWorkbook = univerRef.current.getActiveWorkbook();
        await fWorkbook.endEditingAsync(true);
        const fWorksheet = fWorkbook.getActiveSheet();
        const { cellData } = fWorksheet.getSheet().getSnapshot();
        console.log(cellData);
        console.log(fWorkbook);
        console.log(fWorksheet);
        if (!Object.keys(cellData).length) {
            message.warning('暂无数据！');
            return;
        }
        const data: any = [];
        Object.values(cellData).forEach((item: any, i: number) => {
            data[i] = [];
            for (let k in item) {
                data[i].push(item[k].v || item[k]?.p?.body?.dataStream || '');
            }
        });
        const workbook = XLSX.utils.book_new();
        // 将数据转换为工作表
        const worksheet = XLSX.utils.aoa_to_sheet(data);

        // 将工作表添加到工作簿中
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

        // 导出Excel文件
        XLSX.writeFile(workbook, `${dayjs().format('YYYYMMDDHHmmssSSS')}.xlsx`);
    };

    const handleCancel = () => {
        const fWorkbook = univerRef.current.getActiveWorkbook();
        const fWorksheet = fWorkbook.getActiveSheet();
        const fRange = fWorksheet.getRange(0, 0, 1000, 21);
        // const fRange = fWorksheet.getRange(0, 0, fWorksheet.getMaxRows(), fWorksheet.getMaxColumns());
        fWorksheet.setRowCount(1000);
        fWorksheet.setColumnCount(21);
        fRange.clear();
    };

    return (
        <BaseModal
            open={open}
            style={{ minWidth: 1200 }}
            title="批量导入导出"
            onCancel={handleCancel}
            onOk={async () => {
                const fWorkbook = univerRef.current.getActiveWorkbook();
                await fWorkbook.endEditingAsync(true);
                const fWorksheet = fWorkbook.getActiveSheet();
                const { cellData } = fWorksheet.getSheet().getSnapshot();
                console.log(cellData);
                if (!Object.keys(cellData).length) {
                    message.warning('暂无数据！');
                    return;
                }
                const data: ObjType[] = [];
                const header = partialFields.length
                    ? columns.filter((item) => partialFields.includes(item.dataIndex))
                    : columns;

                for (let j in cellData) {
                    const obj: ObjType = {};
                    header.forEach((item: ObjType, index: number) => {
                        obj[item.dataIndex] = cellData[j][index].v;
                    });
                    data.push(obj);
                }
            }}
        >
            <div style={{ display: 'flex', marginBottom: 12 }}>
                <Tooltip placement="top" title="只能导入xls和xlsx文件">
                    <Upload
                        accept=".xls,.xlsx"
                        beforeUpload={beforeUpload}
                        customRequest={customRequest}
                        showUploadList={false}
                    >
                        <BaseButton type="cancel" icon="icon-Upload" iconType="font">
                            导入数据
                        </BaseButton>
                    </Upload>
                </Tooltip>
                <BaseButton
                    type="success"
                    icon="icon-down1"
                    iconType="font"
                    style={{ marginLeft: 16, marginRight: 16 }}
                    onClick={exportChange}
                >
                    导出数据
                </BaseButton>
                <BaseButton type="cancel" icon={<SyncOutlined />} iconType="antd" onClick={handleCancel}>
                    重置表格
                </BaseButton>
            </div>
            <div id="univer-excel" style={{ height: 600 }}></div>
        </BaseModal>
    );
};
export default Index;
