// 只有上传成功的文件,如果想要上传中和上传失败的在上传中和上传失败时再调用这个方法
export const getFiles = ({ list, onChange, fileType, isForm }: Record<string, any>) => {
    const successFiles: any[] = [];
    const localFiles: any[] = [];
    list?.forEach((item: any) => {
        if (item.down_url) {
            successFiles.push(item);
        } else {
            localFiles.push(item);
        }
    });
    const files: Record<string, any> = {
        localFiles, // 本地文件
        successFiles, // 上传成功的文件
        allFiles: list,
    };
    onChange?.(isForm ? files[fileType] : files);
}

export const downloadFile = (file: File) => {
    const url = window.URL.createObjectURL(file); // 创建一个临时的URL
    const a = document.createElement('a'); // 创建一个<a>元素
    a.style.display = 'none'; // 隐藏该元素
    a.href = url; // 设置href属性为目标URL
    a.download = file.name; // 设置下载后的文件名
    document.body.appendChild(a); // 将其添加到DOM中
    a.click(); // 触发点击事件开始下载
    window.URL.revokeObjectURL(url); // 释放之前创建的URL对象
    document.body.removeChild(a);
};