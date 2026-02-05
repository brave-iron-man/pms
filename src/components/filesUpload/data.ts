export const defaultTooltip =
  "压缩包仅支持：zip/rar/7z; 图片仅支持：png/jpg/jpeg; 文件仅支持：tsv/csv/xls/xlsx/txt/pdf;最多上传50个文件，单个文件≤100MB";

export const defaultAcceptSuffix = [
  "zip",
  "rar",
  "7z",
  "png",
  "jpg",
  "jpeg",
  "tsv",
  "csv",
  "xls",
  "xlsx",
  "txt",
  "pdf",
];

export interface Props {
  id?: string; // 申请单id
  path?: string; // 文件上传目录
  title?: string; // 上传标题
  multiple?: boolean; // 是否支持多选
  maxCount?: number; // 最大上传数量
  tooltip?: string; //文件上传提示
  fileInfo?: any[]; // 初始文件列表
  isForm?: boolean; // 是否是表单
  disabled?: boolean;
  acceptSuffix?: string[]; // 接受文件后缀
  fileType?: string; // allFiles-包含成功、失败、上传中的所有文件；successFiles-所有上传成功文件; newFiles-最新上传成功文件；activeFiles-上传中文件；exceptionFiles-上传失败文件
  onChange?: (params: Record<string, any> | Record<string, any>[]) => void; // 数组时是所有文件，json时是分新上传文件和所有文件
  beforeUploadMethod?: () => Promise<void>;
}
