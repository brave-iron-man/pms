// 只有上传成功的文件,如果想要上传中和上传失败的在上传中和上传失败时再调用这个方法
export const getFiles = ({ list, onChange, isForm, formFileType }: Record<string, any>) => {
    const newFiles: any[] = [];
    const successFiles: any[] = [];
    const activeFiles: any[] = [];
    const exceptionFiles: any[] = [];
    list?.forEach((item: any) => {
        const { isNew, cancel, ...rest } = item;
        if (rest.status === 'active') {
            activeFiles.push(rest);
        } else if (rest.status === 'exception') {
            exceptionFiles.push(rest);
        } else {
            successFiles.push(rest);
            isNew && newFiles.push(rest);
        }
    });

    const files: Record<string, any[]> = {
        allFiles: list,
        successFiles,
        newFiles,
        activeFiles,
        exceptionFiles,
    };
    onChange?.(isForm ? files[formFileType] : files);
}