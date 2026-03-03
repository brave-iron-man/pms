import React, { Fragment, useEffect, useRef, useState } from 'react';
import { Upload, Tooltip, message } from 'antd';
import { SyncOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { RcFile } from 'antd/es/upload';
import * as XLSX from 'xlsx';
import { BaseModal, BaseButton } from '@/uiComponents';
import { ButtonType } from '@/uiComponents/button';
import request, { apiMap } from '@/server';
import { negativeDecimalNumRe } from '@/utils/regular';

import { createUniver, defaultTheme, LocaleType, mergeLocales } from '@univerjs/presets';
import { UniverSheetsCorePreset } from '@univerjs/presets/preset-sheets-core';
import UniverPresetSheetsCoreZhCN from '@univerjs/presets/preset-sheets-core/locales/zh-CN';
import { UniverSheetsSortPreset } from '@univerjs/presets/preset-sheets-sort';
import UniverPresetSheetsSortZhCN from '@univerjs/presets/preset-sheets-sort/locales/zh-CN';
import { UniverSheetsFilterPreset } from '@univerjs/presets/preset-sheets-filter';
import UniverPresetSheetsFilterZhCN from '@univerjs/presets/preset-sheets-filter/locales/zh-CN';
import { UniverSheetsFindReplacePreset } from '@univerjs/presets/preset-sheets-find-replace';
import UniverPresetSheetsFindReplaceZhCN from '@univerjs/presets/preset-sheets-find-replace/locales/zh-CN';

import '@univerjs/presets/lib/styles/preset-sheets-core.css';
import '@univerjs/presets/lib/styles/preset-sheets-sort.css';
import '@univerjs/presets/lib/styles/preset-sheets-filter.css';
import '@univerjs/presets/lib/styles/preset-sheets-find-replace.css';

const filesType = ['xls', 'xlsx'];
const stringToNumber = (value: string) => {
    if (typeof value === 'string' && negativeDecimalNumRe.test(value)) {
        return Number(value);
    }
    return value;
};

interface Props {
    disabled?: boolean;
    buttonText?: string;
    buttonIcon?: string;
    buttonType?: ButtonType;
    buttonIconType?: 'antd' | 'font' | 'symbol';
    buttonStyle?: React.CSSProperties;
    title?: string;
    columns: ObjType[]; // 不能带序号
    requestParams?: ObjType;
    url?: string; // 请求接口地址
    partialFields?: string[]; // 部分字段-有时接口可能不需要保存所有字段
    fieldsMap?: ObjType;
    list?: (value: ObjType[]) => void;
}
const Index = ({
    disabled,
    buttonType = 'cancel',
    buttonText = '批量导入',
    buttonIcon = 'icon-bulk_import',
    buttonIconType = 'symbol',
    title = '批量导入导出',
    columns = [],
    partialFields = [],
    requestParams = {},
    fieldsMap = {},
    buttonStyle = { marginRight: 16 },
    url,
    list,
}: Props) => {
    const [open, setOpen] = useState<boolean>(false);
    const univerRef = useRef<any>();
    const idRef = useRef(Math.random());

    useEffect(() => {
        if (!open || univerRef.current) return;
        const { univer, univerAPI } = createUniver({
            locale: LocaleType.ZH_CN,
            locales: {
                [LocaleType.ZH_CN]: mergeLocales(
                    UniverPresetSheetsCoreZhCN,
                    UniverPresetSheetsFilterZhCN,
                    UniverPresetSheetsSortZhCN,
                    UniverPresetSheetsFindReplaceZhCN,
                ),
            },
            presets: [
                UniverSheetsCorePreset({
                    container: `univer-excel${idRef.current}`,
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

        // 粘贴前事件
        univerAPI.addEvent(univerAPI.Event.BeforeClipboardPaste, (params: ObjType) => {
            let { text, html } = params;
            if (text) {
                const obj: ObjType = {};
                const str = text.endsWith('\r\n') ? text.slice(0, -2) : text;

                const data = str.split('\r\n');
                const newColumns: ObjType = {};
                data[0].split('\t').forEach((value: string, index: number) => {
                    const item = columns.find((col) => col.title === value);
                    if (item) {
                        newColumns[index] = item;
                    }
                });
                data.forEach((item: string, i: number) => {
                    obj[i] = {};
                    let index = 0;
                    item.split('\t').forEach((subItem: string, j: number) => {
                        if (newColumns[j]) {
                            // 要求某列是数字类型（防止粘贴时是字符串数字）
                            if (newColumns[j].isNumber) {
                                if (typeof subItem === 'string' && !isNaN(Number(subItem))) {
                                    obj[i][index] = subItem ? Number(subItem) : null;
                                } else {
                                    obj[i][index] = subItem === undefined ? null : subItem;
                                }
                            } else {
                                obj[i][index] = subItem;
                            }
                            ++index;
                        }
                    });
                });

                // str.split('\r\n').forEach((item: string, i: number) => {
                //     obj[i] = {};
                //     item.split('\t').forEach((subItem: string, j: number) => {
                //         // 要求某列是数字类型（防止粘贴时是字符串数字）
                //         if (columns[j].isNumber) {
                //             if (typeof subItem === 'string' && !isNaN(Number(subItem))) {
                //                 obj[i][j] = Number(subItem);
                //             } else {
                //                 obj[i][j] = subItem === undefined ? null : subItem;
                //             }
                //         } else {
                //             obj[i][j] = subItem;
                //         }
                //     });
                // });
                const rowNum = text.split('\r\n').length + 1;
                const columnsNum = text.split('\r\n')[0].split('\t').length;
                const fWorkbook = univerRef.current.getActiveWorkbook();
                const fWorksheet = fWorkbook.getActiveSheet();
                const fRange = fWorksheet.getRange(0, 0, columnsNum, rowNum);
                console.log(obj);
                fRange.setValues(obj);
            }
            // 如果想取消粘贴操作
            params.cancel = true;
        });
    }, [open]);

    useEffect(() => {
        open && columns.length && url && getExcelData();
    }, [open]);

    // 获取数据
    const getExcelData = async () => {
        const { data, msg, status } = await request.post(url!, {
            page: 1,
            page_size: 100000,
            ...requestParams,
        });
        if (status.value === 200) {
            if (columns.length) {
                const obj: ObjType = { 0: {} };
                // const arr = columns[0].dataIndex === 'sort_num' ? columns[0].slice(1) : columns;
                const fWorkbook = univerRef.current.getActiveWorkbook();
                const fWorksheet = fWorkbook.getActiveSheet();
                const fRange = fWorksheet.getRange(0, 0, columns.length, data.result.length + 1);
                fWorksheet.setRowCount(data.result.length + 1);
                fWorksheet.setColumnCount(columns.length);
                columns.forEach((item: ObjType, i: number) => {
                    obj[0][i] = item.title;
                });
                data.result.forEach((item: ObjType, i: number) => {
                    obj[i + 1] = {};
                    columns.forEach((subItem: ObjType, j: number) => {
                        const tableName = subItem?.props?.tableName;
                        const k = subItem.alias || subItem.dataIndex;
                        const fieldMapObj = fieldsMap[k] || {};
                        const value = (tableName ? item[tableName] : item)[k]; // 可能是枚举值
                        obj[i + 1][j] = fieldMapObj[value?.value ?? value] ?? value;
                    });
                });
                fRange.setValues(obj);
            }
        } else {
            message.error(msg);
        }
    };

    // 文件上传前
    const beforeUpload = (file: RcFile, FileList: RcFile[]) => {
        const arr = file.name.split('.');
        if (!(arr.length === 2 && filesType.includes(arr[1]))) {
            message.warning(file.name + '文件格式不正确！');
            return false;
        }
        return true;
    };

    // 自定义antd文件上传
    const customRequest = ({ file }: ObjType) => {
        const reader = new FileReader();

        reader.onload = (e: any) => {
            const bstr = e.target.result;
            const wb = XLSX.read(bstr, { type: 'binary' });
            const wsname = wb.SheetNames[0]; // 获取第一个工作表的名称
            const ws = wb.Sheets[wsname]; // 获取工作表数据
            const data: string[][] = XLSX.utils.sheet_to_json(ws, { header: 1 }); // 转换为JSON数组，header: 1 表示第一行是标题行
            const fWorkbook = univerRef.current.getActiveWorkbook();
            const fWorksheet = fWorkbook.getActiveSheet();

            if (data.length > 0) {
                const rowCount = data.length;
                const columnCount = Math.max(...data.map((item: any) => item.length));
                fWorksheet.setRowCount(rowCount);
                fWorksheet.setColumnCount(columnCount);
                const fRange = fWorksheet.getRange(0, 0, rowCount, columnCount);
                const row: ObjType = {};
                const indexArr = Object.keys(data[0]);
                data.slice(1).forEach((row: any) => {
                    indexArr.forEach((key: string) => {
                        row[key] ??= null;
                    });
                });

                const newColumns: ObjType = {};
                data[0].forEach((value: string, index: number) => {
                    const item = columns.find((col) => col.title === value);
                    if (item) {
                        newColumns[index] = item;
                    }
                });
                data.forEach((item: any, i: number) => {
                    row[i] = {};
                    let index = 0;
                    item.forEach((subItem: any, j: number) => {
                        if (newColumns[j]) {
                            // 要求某列是数字类型（防止粘贴时是字符串数字）
                            if (newColumns[j].isNumber) {
                                if (typeof subItem === 'string' && !isNaN(Number(subItem))) {
                                    row[i][index] = subItem ? Number(subItem) : null;
                                } else {
                                    row[i][index] = subItem === undefined ? null : subItem;
                                }
                            } else if (newColumns[j].isString) {
                                // 要求某列是字符串数字类型（防止粘贴时是数字）
                                row[i][index] = typeof subItem === 'number' ? '' + subItem : (subItem ?? '');
                            } else {
                                row[i][index] = subItem;
                            }
                            ++index;
                        }
                    });
                });
                // data.forEach((item: any, i: number) => {
                //     row[i] = {};
                //     item.forEach((subItem: any, j: number) => {
                //         // 要求某列是数字类型（防止粘贴时是字符串数字）
                //         if (columns[j].isNumber) {
                //             if (typeof subItem === 'string' && !isNaN(Number(subItem))) {
                //                 row[i][j] = Number(subItem);
                //             } else {
                //                 row[i][j] = subItem === undefined ? null : subItem;
                //             }
                //         } else if (columns[j].isString) {
                //             // 要求某列是字符串数字类型（防止粘贴时是数字）
                //             row[i][j] = typeof subItem === 'number' ? '' + subItem : (subItem ?? '');
                //         } else {
                //             row[i][j] = subItem;
                //         }
                //     });
                // });
                fRange.setValues(row);
            }
        };
        reader.readAsArrayBuffer(file);
    };

    // 导出数据
    const exportChange = async () => {
        const fWorkbook = univerRef.current.getActiveWorkbook();
        await fWorkbook.endEditingAsync();
        const fWorksheet = fWorkbook.getActiveSheet();
        const { cellData } = fWorksheet.getSheet().getSnapshot();
        if (!Object.keys(cellData).length) {
            message.warning('暂无数据！');
            return;
        }
        const data: any = [];
        const newColumns: ObjType = {};
        for (const k in cellData[0]) {
            const obj = columns.find((item) => item.title === cellData[0][k].v);
            if (obj) {
                newColumns[k] = obj;
            }
        }
        Object.values(cellData).forEach((item: any, i: number) => {
            data[i] = [];
            for (let j in newColumns) {
                data[i].push(item[j]?.v ?? item[j]?.p?.body?.dataStream ?? null); // 如何有换行就会出现第二种
            }
        });

        // // const newColumns: ObjType[] = columns[0].dataIndex === 'sort_num' ? columns[0].slice(1) : columns;
        // Object.values(cellData).forEach((item: any, i: number) => {
        //     data[i] = [];
        //     columns.forEach((subItem, j) => {
        //         data[i].push(item[j]?.v || item[j]?.p?.body?.dataStream || ''); // 如何有换行就会出现第二种
        //     });
        //     // for (let k in item) {
        //     //     data[i].push(item[k].v || item[k]?.p?.body?.dataStream || ''); // 如何有换行就会出现第二种
        //     // }
        // });
        const workbook = XLSX.utils.book_new();
        // 将数据转换为工作表
        const worksheet = XLSX.utils.aoa_to_sheet(data);

        // 将工作表添加到工作簿中
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

        // 导出Excel文件
        XLSX.writeFile(workbook, `${dayjs().format('YYYYMMDDHHmmssSSS')}.xlsx`);
    };

    // 取消弹框
    const handleCancel = (value = false) => {
        const fWorkbook = univerRef.current.getActiveWorkbook();
        const fWorksheet = fWorkbook.getActiveSheet();
        const fRange = fWorksheet.getRange(0, 0, 1000, 21);
        fWorksheet.setRowCount(1000);
        fWorksheet.setColumnCount(21);
        fRange.clear();
        setOpen(value);
    };

    const showChange = () => {
        if (!columns.length) {
            message.warning('必须配置列信息');
            return;
        }
        setOpen(true);
    };

    return (
        <Fragment>
            <BaseButton
                type={buttonType}
                icon={buttonIcon}
                iconType={buttonIconType}
                disabled={disabled}
                style={buttonStyle}
                onClick={showChange}
            >
                {buttonText}
            </BaseButton>
            <BaseModal
                open={open}
                title={title}
                style={{ minWidth: 1200 }}
                destroyOnHidden={false}
                onCancel={() => handleCancel()}
                onOk={async () => {
                    const fWorkbook = univerRef.current.getActiveWorkbook();
                    await fWorkbook.endEditingAsync();
                    const fWorksheet = fWorkbook.getActiveSheet();
                    const { cellData } = fWorksheet.getSheet().getSnapshot();
                    console.log(cellData);
                    if (!Object.keys(cellData).length) {
                        message.warning('暂无数据！');
                        return;
                    }
                    const data: ObjType[] = [];
                    let header: ObjType[] = partialFields.length
                        ? columns.filter((item) => partialFields.includes(item.dataIndex))
                        : columns;

                    const newColumns: ObjType = {};
                    for (let k in cellData[0]) {
                        const obj = header.find((item) => item.title === cellData[0][k].v);
                        if (obj) {
                            newColumns[k] = obj;
                        }
                    }

                    for (let j in cellData) {
                        const obj: ObjType = {};
                        for (let k in newColumns) {
                            let fieldMapObj: ObjType = {};
                            const dataIndex = newColumns[k].dataIndex;
                            if (fieldsMap[dataIndex]) {
                                fieldMapObj = Object.fromEntries(
                                    Object.entries(fieldsMap[dataIndex]).map(([key, value]) => [
                                        value,
                                        stringToNumber(key),
                                    ]),
                                );
                            }
                            // 如何有换行就会出现第二种
                            const value = (cellData[j][k]?.v ?? cellData[j][k]?.p?.body?.dataStream) || null;
                            obj[dataIndex] = fieldMapObj[value] ?? value;
                        }
                        data.push(obj);
                    }

                    // for (let j in cellData) {
                    //     const obj: ObjType = {};
                    //     header.forEach((item: ObjType, index: number) => {
                    //         let fieldMapObj: ObjType = {};
                    //         if (fieldsMap[item.dataIndex]) {
                    //             fieldMapObj = Object.fromEntries(
                    //                 Object.entries(fieldsMap[item.dataIndex]).map(([key, value]) => [
                    //                     value,
                    //                     stringToNumber(key),
                    //                 ]),
                    //             );
                    //         }
                    //         // 如何有换行就会出现第二种
                    //         const value = (cellData[j][index]?.v ?? cellData[j][index]?.p?.body?.dataStream) || null;
                    //         obj[item.dataIndex] = fieldMapObj[value] ?? value;
                    //     });
                    //     data.push(obj);
                    // }
                    list?.(data.slice(1));
                    handleCancel();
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
                    <BaseButton
                        type="cancel"
                        icon={<SyncOutlined />}
                        iconType="antd"
                        onClick={() => handleCancel(true)}
                    >
                        重置表格
                    </BaseButton>
                </div>
                <div id={`univer-excel${idRef.current}`} style={{ height: 600 }}></div>
            </BaseModal>
        </Fragment>
    );
};
export default Index;
