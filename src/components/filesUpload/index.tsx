import React, { useState, useEffect } from 'react';
import { Upload, Progress, message } from 'antd';
import { AxiosProgressEvent } from 'axios';
import type { RcFile } from 'antd/es/upload';
import { BaseButton } from '@/uiComponents';
import { BaseIcon } from '@/uiComponents';
import styles from './index.module.scss';
import request, { apiMap } from '@/server';

const defaultTooltip =
    '压缩包仅支持：zip/rar/7z; 图片仅支持：png/jpg/jpeg; 文件仅支持：tsv/csv/xls/xlsx/txt;最多上传50个文件，单个文件≤100MB';

interface Params {
    newAttachments: any[];
    allAttachments: any[];
}
interface Props {
    form?: any;
    formKey?: string;
    id?: string;
    path?: string;
    // isSave?: boolean;
    title?: string;
    multiple?: boolean;
    maxCount?: number;
    tooltip?: string;
    items?: any[];
    disabled?: boolean;
    // isUpdate?: boolean;
    acceptSuffix?: string[];
    onChange?: (params: Params) => void;
}
const Index = ({
    id,
    title,
    form,
    tooltip,
    path = '',
    formKey = 'files',
    // isSave = true,
    multiple = false,
    maxCount = 50,
    items = [],
    disabled = false,
    acceptSuffix = ['zip', 'rar', '7z', 'png', 'jpg', 'jpeg', 'tsv', 'csv', 'xls', 'xlsx', 'txt'],
    onChange,
}: Props) => {
    console.log(111);
    const [list, setList] = useState<any>(items);
    useEffect(() => {
        setList(items);
    }, [items]);

    useEffect(() => {
        const newAttachments: any[] = [];
        const allAttachments: any[] = [];
        list?.forEach((item: any) => {
            const { isNew, ...rest } = item;
            if (!rest.status) {
                allAttachments.push(rest);
                isNew && newAttachments.push(rest);
            }
        });
        if (form) {
            form.setFieldsValue({
                ...form.getFieldsValue(),
                [formKey]: allAttachments,
            });
        } else {
            onChange?.({
                newAttachments,
                allAttachments,
            });
        }
    }, [list]);
    // 上传文件
    const uplaodFile = (file: RcFile, unique: string, controller: AbortController) => {
        list.push({
            id: unique,
            isNew: true,
            percent: 0,
            file_name: file.name,
            status: 'active',
            controller,
        });
        setList([...list]);
        const formData = new FormData();
        formData.append('files', file);
        request
            .post(apiMap.uplodsfile + path, formData, {
                signal: controller.signal,
                headers: { 'Content-Type': 'multipart/form-data' },
                onUploadProgress: (e: AxiosProgressEvent) => {
                    const index = list.findIndex((item: any) => item.id === unique);
                    if (e.progress !== 1) {
                        list[index].percent = (e.progress || 0) * 100;
                        setList([...list]);
                    }
                },
            })
            .then(({ msg, status, data }: any) => {
                const index = list.findIndex((item: any) => item.id === unique);
                if (status.value === 200) {
                    // isSave && save([{ ...data[0] }]);
                    list.splice(index, 1, { isNew: true, ...data[0] });
                } else {
                    message.error(msg);
                    list[index].percent = 100;
                    list[index].status = 'exception';
                }
                setList([...list]);
            })
            .catch((err) => {
                // 排除手动取消请求
                if (err.message !== 'canceled') {
                    const index = list.findIndex((item: any) => item.id === unique);
                    list[index].percent = 100;
                    list[index].status = 'exception';
                    setList([...list]);
                }
            });
    };

    // 保存文件
    // const save = async (files: any = []) => {
    //     if (!files.length) return;
    //     const { status, msg }: any = await request.post(apiMap.resultEntryAttachmentUpload, {
    //         param: {
    //             ids: [id],
    //             files,
    //         },
    //     });
    //     if (status.value !== 200) {
    //         message.error(msg);
    //     }
    // };

    // 删除附件接口
    const deleteFile = (index: number) => {
        if (disabled) {
            message.warning('文件不能删除！');
            return;
        }
        if (list[index].status) {
            list[index].status === 'active' && list[index].controller.abort();
            list.splice(index, 1);
            setList([...list]);
            return;
        }
        request
            .get(apiMap.deletefile + path + `/${list[index].id}`)
            .then(({ status, msg }: any) => {
                if (status.value === 200) {
                    list.splice(index, 1);
                    setList([...list]);
                } else {
                    message.error(msg);
                }
            })
            .catch(() => {});
    };

    // 图片上传前
    const beforeUpload = (file: RcFile, FileList: RcFile[]) => {
        const arr = file.name.split('.');
        if (list.length + FileList.length > 50) {
            message.error('最多只能上传50张图片！');
            return false;
        } else if (!(arr.length === 2 && acceptSuffix.some((item) => file.name.endsWith(item)))) {
            message.warning(file.name + '文件格式不正确！');
            return false;
        } else if (file.size > 1024 * 1024 * 100) {
            message.warning(file.name + '大小超过100MB！');
            return false;
        }
        return true;
    };

    // 自定义antd图片上传
    const customRequest = ({ file }: Record<string, any>) => {
        const unique = Math.random().toString();
        const controller = new AbortController();
        uplaodFile(file, unique, controller);
    };

    return (
        <div className={styles.container}>
            <Upload
                beforeUpload={beforeUpload}
                customRequest={customRequest}
                disabled={disabled}
                maxCount={maxCount}
                showUploadList={false}
                multiple={multiple}
            >
                <BaseButton
                    type="cancel"
                    disabled={disabled}
                    icon="icon-Upload"
                    iconType="font"
                    iconClass={styles.uploadIcon}
                >
                    上传文件
                </BaseButton>
            </Upload>
            <div className={styles.require}>
                <span className={styles.requireStar}>*</span>
                <span className={styles.requireText}>{tooltip || defaultTooltip}</span>
            </div>
            <div className={styles.fileBox}>
                {!!list.length &&
                    list.map((item: any, index: number) => (
                        <div className={styles.file} key={item.id}>
                            <div className={styles.fileBlock}>
                                <div className={styles.fileName}>{item.file_name || item.attach_name}</div>
                                <div className={styles.deleteBlock}>
                                    <BaseIcon
                                        icon="icon-del"
                                        iconClass={`${styles.delete}`}
                                        onClick={() => deleteFile(index)}
                                    />
                                </div>
                                <BaseIcon icon="icon-down1" iconClass={`${styles.download}`} />
                                {item.status && (
                                    <Progress
                                        size="small"
                                        showInfo={false}
                                        status={item.status}
                                        percent={item.percent}
                                        className={styles.progress}
                                    />
                                )}
                            </div>
                        </div>
                    ))}
            </div>
        </div>
    );
};

export default Index;
