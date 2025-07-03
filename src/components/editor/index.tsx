import { useState, useEffect } from 'react';
import { message } from 'antd';
import { Editor, Toolbar } from '@wangeditor/editor-for-react';
import { IDomEditor, IEditorConfig, IToolbarConfig } from '@wangeditor/editor';
import { SlateElement } from '@wangeditor/editor';
import '@wangeditor/editor/dist/css/style.css';

type ImageElement = SlateElement & {
    src: string;
    alt: string;
    url: string;
    href: string;
};

interface IEditorProps {
    form?: any;
    formKey?: string;
    defaultHtml?: string;
    placeholder?: string;
    editorConfig?: Partial<IEditorConfig>;
}

const MyEditor = ({
    form,
    formKey = 'editor',
    defaultHtml = '',
    placeholder = '请输入内容',
    editorConfig = {
        MENU_CONF: {},
    },
}: IEditorProps) => {
    // 编辑器内容
    const [html, setHtml] = useState(defaultHtml);
    // editor 实例
    const [editor, setEditor] = useState<IDomEditor | null>(null);

    // 工具栏配置
    const toolbarConfig: Partial<IToolbarConfig> = {};

    editorConfig.placeholder = placeholder;

    // 自定义校验链接
    const customCheckLinkFn = (text: string, url: string): string | boolean | undefined => {
        if (!url) {
            return;
        }
        if (url.indexOf('http') !== 0) {
            message.warning('链接必须以 http/https 开头');
            return;
        }
        return true;
        // 返回值有三种选择：
        // 1. 返回 true ，说明检查通过，编辑器将正常插入链接
        // 2. 返回一个字符串，说明检查未通过，编辑器会阻止插入。会 alert 出错误信息（即返回的字符串）
        // 3. 返回 undefined（即没有任何返回），说明检查未通过，编辑器会阻止插入。但不会提示任何信息
    };

    // 插入链接
    editorConfig.MENU_CONF!['insertLink'] = {
        onInsertedImage(imageNode: ImageElement | null) {
            if (imageNode == null) return;

            const { src, alt, url, href } = imageNode;
            console.log('inserted image', src, alt, url, href);
        },
        checkLink: customCheckLinkFn,
    };

    // 更新链接
    editorConfig.MENU_CONF!['editLink'] = {
        checkLink: customCheckLinkFn,
    };

    const onChange = (editor: IDomEditor) => {
        const value = editor.isEmpty() ? '' : editor.getHtml();
        setHtml(value);
        form?.setFieldValue({
            ...form.getFieldsValue(),
            [formKey]: value,
        });
    };

    useEffect(() => {
        return () => {
            if (editor == null) return;
            editor.destroy();
            setEditor(null);
        };
    }, [editor]);

    useEffect(() => {
        setHtml(defaultHtml);
    }, [defaultHtml]);

    console.log(html);

    return (
        <>
            <div style={{ border: '1px solid #ccc', zIndex: 100 }}>
                <Toolbar
                    mode="default"
                    editor={editor}
                    defaultConfig={toolbarConfig}
                    style={{ borderBottom: '1px solid #ccc' }}
                />
                <Editor
                    mode="default"
                    value={html}
                    onCreated={setEditor}
                    defaultConfig={editorConfig}
                    onChange={onChange}
                    style={{ height: '500px', overflowY: 'hidden' }}
                />
            </div>
        </>
    );
};

export default MyEditor;
