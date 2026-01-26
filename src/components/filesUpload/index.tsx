import React, { useState, useEffect, useRef } from "react";
import { Upload, Progress, message } from "antd";
import axios, { AxiosProgressEvent } from "axios";
import type { RcFile } from "antd/es/upload";
import { BaseButton } from "@/uiComponents";
import { BaseIcon } from "@/uiComponents";
import styles from "./index.module.scss";
import request, { apiMap } from "@/server";
import { getFiles } from "./tools";
import { defaultTooltip, defaultAcceptSuffix, Props } from "./data";

const CancelToken = axios.CancelToken;
const Index = ({
  id,
  tooltip,
  path = "",
  fileInfo = [],
  maxCount = 50,
  multiple = true,
  isForm = true,
  disabled = false,
  title = "上传文件",
  fileType = "successFiles",
  acceptSuffix = defaultAcceptSuffix,
  onChange,
}: Props) => {
  const counter = useRef(0); // 因请求做了防抖，当多文件上传时会被取消，所以加一个计数器在请求连接后面
  const [list, setList] = useState<any>(fileInfo);

<<<<<<< HEAD
  useEffect(() => {
    // 避免上传完图片后出现抖动
    const isExist = fileInfo.every((m) =>
      list.some((n: Record<string, any>) => m.id === n.id)
    );
    if (!isExist) {
      setList(fileInfo);
      getFiles({ onChange, list: fileInfo, isForm, fileType });
    }
  }, [JSON.stringify(fileInfo)]);
=======
    useEffect(() => {
        // 避免上传完图片后出现抖动
        const isExist = fileInfo.every((m) => list.some((n: Record<string, any>) => m.id === n.id));
        if (!isExist) {
            setList(fileInfo);
            getFiles({ onChange, list: fileInfo, isForm, fileType });
        }
    }, [JSON.stringify(fileInfo)]);

    // 上传文件
    const uplaodFile = (file: RcFile, unique: string) => {
        list.push({
            id: unique,
            isNew: true,
            percent: 0,
            file_name: file.name,
            status: 'active',
            cancel: null,
        });
        setList([...list]);
        getFiles({ onChange, list, isForm, fileType });
        const formData: Record<string, any> = new FormData();
        formData.append('id', id);
        formData.append('file', file);
        request
            .post(apiMap.uploadFile + path + `?random=${++counter.current}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                cancelToken: new CancelToken(function executor(c) {
                    list.at(-1).cancel = c;
                }),
                onUploadProgress: (e: AxiosProgressEvent) => {
                    // 因局部作用域问题导致删除正在上传的文件时此作用域的list不会被删除，所以需要再次筛选
                    const arr = list.filter((item: any) => item.cancel);
                    const index = arr.findIndex((item: any) => item.id === unique);
                    if (e.progress !== 1) {
                        arr[index].percent = (e.progress || 0) * 100;
                        setList([...arr]);
                    }
                },
            })
            .then(({ msg, status, data }: any) => {
                const index = list.findIndex((item: any) => item.id === unique);
                if (status.value === 200) {
                    list.splice(index, 1, { isNew: true, ...data });
                } else {
                    message.error(msg);
                    list[index].percent = 100;
                    list[index].status = 'exception';
                }
                setList([...list]);
                getFiles({ onChange, list, isForm, fileType });
            })
            .catch((err) => {
                // 排除手动取消请求
                if (!err.message.includes('canceled')) {
                    const index = list.findIndex((item: any) => item.id === unique);
                    list[index].percent = 100;
                    list[index].status = 'exception';
                    setList([...list]);
                    getFiles({ onChange, list, isForm, fileType });
                }
            });
    };
>>>>>>> 7e1bf7b (fix: pms运营-开题任务-开题汇总)

  // 上传文件
  const uplaodFile = (file: RcFile, unique: string) => {
    list.push({
      id: unique,
      isNew: true,
      percent: 0,
      file_name: file.name,
      status: "active",
      cancel: null,
    });
    setList([...list]);
    getFiles({ onChange, list, isForm, fileType });
    const formData: Record<string, any> = new FormData();
    formData.append("id", id);
    formData.append("file", file);
    request
      .post(
        apiMap.uploadFile + path + `?random=${++counter.current}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          cancelToken: new CancelToken(function executor(c) {
            list.at(-1).cancel = c;
          }),
          onUploadProgress: (e: AxiosProgressEvent) => {
            // 因局部作用域问题导致删除正在上传的文件时此作用域的list不会被删除，所以需要再次筛选
            const arr = list.filter((item: any) => item.cancel);
            const index = arr.findIndex((item: any) => item.id === unique);
            if (e.progress !== 1) {
              arr[index].percent = (e.progress || 0) * 100;
              setList([...arr]);
            }
          },
        }
      )
      .then(({ msg, status, data }: any) => {
        const index = list.findIndex((item: any) => item.id === unique);
        if (status.value === 200) {
          list.splice(index, 1, { isNew: true, ...data });
        } else {
          message.error(msg);
          list[index].percent = 100;
          list[index].status = "exception";
        }
        setList([...list]);
<<<<<<< HEAD
        getFiles({ onChange, list, isForm });
      })
      .catch((err) => {
        // 排除手动取消请求
        if (!err.message.includes("canceled")) {
          const index = list.findIndex((item: any) => item.id === unique);
          list[index].percent = 100;
          list[index].status = "exception";
          setList([...list]);
          getFiles({ onChange, list, isForm, fileType });
=======
        getFiles({ onChange, list, isForm, fileType });
    };

    // 图片上传前
    const beforeUpload = (file: RcFile, FileList: RcFile[]) => {
        // if (!id) {
        //     message.warning('此单id不存在，请先保存后再上传');
        //     return false;
        // }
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
>>>>>>> 7e1bf7b (fix: pms运营-开题任务-开题汇总)
        }
      });
  };

  // 删除附件接口
  const deleteFile = async (index: number) => {
    if (disabled) {
      message.warning("文件不能删除！");
      return;
    }

    if (list[index].status) {
      list[index].cancel();
      list[index].cancel = null;
    } else {
      const { status, msg } = await request.get(list[index].del_url);
      if (status.value !== 200) {
        message.error(msg);
        return;
      }
    }

    list.splice(index, 1);
    setList([...list]);
    getFiles({ onChange, list, isForm, fileType });
  };

  // 图片上传前
  const beforeUpload = (file: RcFile, FileList: RcFile[]) => {
    if (!id) {
      message.warning("请保存申请单，生成id后再上传附件！");
      return false;
    }
    const arr = file.name.split(".");
    if (list.length + FileList.length > 50) {
      message.error("最多只能上传50张图片！");
      return false;
    } else if (
      !(
        arr.length === 2 &&
        acceptSuffix.some((item) => file.name.endsWith(item))
      )
    ) {
      message.warning(file.name + "文件格式不正确！");
      return false;
    } else if (file.size > 1024 * 1024 * 100) {
      message.warning(file.name + "大小超过100MB！");
      return false;
    }
    return true;
  };

  // 自定义antd图片上传
  const customRequest = ({ file }: Record<string, any>) => {
    const unique = Math.random().toString();
    uplaodFile(file, unique);
  };

  // 文件下载
  const downloadChange = (index: number) => {
    if (list[index].status === "active") {
      message.warning("文件正在上传中，不能下载！");
      return;
    } else if (list[index].status === "exception") {
      message.warning("文件上传失败，不能下载！");
      return;
    }
    window.open(list[index].down_url, "_self");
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
        <span className={styles.requireText}>{tooltip || defaultTooltip}</span>
      </div>
      <div className={styles.fileBox}>
        {!!list.length &&
          list.map((item: any, index: number) => (
            <div
              className={styles.file}
              key={item.id}
            >
              <div className={styles.fileBlock}>
                <div className={styles.fileName}>
                  {item.file_name || item.attach_name}
                </div>
                <div className={styles.deleteBlock}>
                  <BaseIcon
                    icon="icon-del"
                    iconClass={`${styles.delete} ${
                      disabled ? styles.disabled : ""
                    }`}
                    onClick={() => deleteFile(index)}
                  />
                </div>
                <BaseIcon
                  icon="icon-down1"
                  iconClass={`${styles.download}`}
                  onClick={() => downloadChange(index)}
                />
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
