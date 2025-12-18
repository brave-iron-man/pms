import React, { useState, useEffect } from 'react';
import { Upload, Progress, message } from 'antd';
import { AxiosProgressEvent } from 'axios';
import type { RcFile } from 'antd/es/upload';
import { BaseButton } from '@/uiComponents';
import { BaseIcon } from '@/uiComponents';
import styles from './index.module.scss';
import request, { apiMap } from '@/server';
import { getFiles, downloadFile } from './tools';
import { defaultTooltip, defaultAcceptSuffix, Props } from './data';

const Index = ({
    tooltip = defaultTooltip,
    fileInfo = [],
    maxCount = 50,
    maxSize = 100,
    unit = 'MB',
    multiple = true,
    disabled = false,
    title = '上传文件',
    isForm = true,
    fileType = 'localFiles',
    acceptSuffix = defaultAcceptSuffix,
    onChange,
}: Props) => {
    const [list, setList] = useState<any>(fileInfo);

    useEffect(() => {
        // 避免上传完图片后出现抖动
        const isExist = fileInfo.every((m) => list.some((n: Record<string, any>) => m.id === n.id));
        if (!isExist) {
            setList(fileInfo);
            getFiles({ onChange, list: fileInfo, fileType, isForm });
        }
    }, [JSON.stringify(fileInfo)]);

    // 删除附件接口
    const deleteFile = async (index: number) => {
        if (disabled) {
            message.warning('文件不能删除！');
            return;
        }

        if (list[index].del_url) {
            const { status, msg } = await request.get(list[index].del_url);
            if (status.value !== 200) {
                message.error(msg);
                return;
            }
        }

        list.splice(index, 1);
        setList([...list]);
        getFiles({ onChange, list, fileType, isForm });
    };

    // 图片上传前
    const beforeUpload = (file: RcFile, FileList: RcFile[]) => {
        const arr = file.name.split('.');
        if (list.length + FileList.length > maxCount) {
            message.error(`最多只能上传${maxCount}张图片！`);
            return false;
        } else if (!(arr.length === 2 && acceptSuffix.some((item) => file.name.endsWith(item)))) {
            message.warning(file.name + '文件格式不正确！');
            return false;
        } else if (file.size > 1024 * 1024 * maxSize) {
            message.warning(file.name + `大小超过${maxSize}${unit}！`);
            return false;
        }
        return true;
    };

    // 自定义antd图片上传
    const customRequest = ({ file }: Record<string, any>) => {
        list.push(file);
        setList([...list]);
        getFiles({ onChange, list, fileType, isForm });
    };

    // 文件下载
    const downloadChange = (index: number) => {
        if (list[index].down_url) {
            window.open(list[index].down_url, '_self');
        } else {
            downloadFile(list[index]);
        }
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
                    {title}
                </BaseButton>
            </Upload>
            <div className={styles.require}>
                <span className={styles.requireStar}>*</span>
                <span className={styles.requireText}>{tooltip}</span>
            </div>
            <div className={styles.fileBox}>
                {!!list.length &&
                    list.map((item: any, index: number) => (
                        <div className={styles.file} key={index}>
                            <div className={styles.fileBlock}>
                                <div className={styles.fileName}>{item.name || item.file_name || item.attach_name}</div>
                                <div className={styles.deleteBlock}>
                                    <BaseIcon
                                        icon="icon-del"
                                        iconClass={`${styles.delete} ${disabled ? styles.disabled : ''}`}
                                        onClick={() => deleteFile(index)}
                                    />
                                </div>
                                <BaseIcon
                                    icon="icon-down1"
                                    iconClass={`${styles.download}`}
                                    onClick={() => downloadChange(index)}
                                />
                            </div>
                        </div>
                    ))}
            </div>
        </div>
    );
};

export default Index;
