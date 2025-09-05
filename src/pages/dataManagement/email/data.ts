export const getResultData = ({ deliveryMethod, data }: ObjType) => {
    // 1-云平台、2-百度网盘、3-TOS、4-硬盘、5-其他、6-返样
    const style = "text-align: center; padding: 0 10px;";
    if (deliveryMethod === '1') {
        let body = '';
        data.list.forEach((item: ObjType) => {
            body += `
            <td style=${style}>${item.cloud_name}</td>
            <td style=${style}>${item.casting_time}</td>
            <td style=${style}><a href="https://www.genescloud.cn">https://www.genescloud.cn</a></td>
            <td style=${style}><a href="https://lh6249c0t5.feishu.cn/docx/doxcnBr63PI30qBmLLsbYEJO6Pb">https://lh6249c0t5.feishu.cn/docx/doxcnBr63PI30qBmLLsbYEJO6Pb</a></td>
            <td style=${style}>${item.remark}</td>
            `;
        })
        return `<table border="1" cellspacing="0" cellpadding="0">
            <tr>
            <td style=${style}>云平台用户名</td>
            <td style=${style}>释放时间</td>
            <td style=${style}>云平台网址</td>
            <td style=${style}>云平台操作指南</td>
            <td style=${style}>备注</td>
            </tr>
            <tr>${body}</tr>
        </table>`
    } else if (deliveryMethod === '4') {
        let body = '';
        const typeMap: Record<string, string> = {
            1: '客户硬盘',
            2: '公司硬盘',
            3: '销售硬盘',
        }
        data.disk_list.forEach((item: ObjType) => {
            body += `
            <td style=${style}>${item.code}</td>
            <td style=${style}>${typeMap[item.type]}</td>
            <td style=${style}>${item.psn_code}</td>
            <td style=${style}>${data.send_info.send_code}</td>
            <td style=${style}>${data.send_info.send_date}</td>
            <td style=${style}>${data.send_info.contact_name}</td>
            <td style=${style}>${data.send_info.address}</td>
            `;
        })
        return `<table border="1" cellspacing="0" cellpadding="0">
            <tr>
            <td style=${style}>硬盘编号</td>
            <td style=${style}>硬盘类型</td>
            <td style=${style}>派森诺硬盘编号</td>
            <td style=${style}>寄送单号</td>
            <td style=${style}>寄送日期</td>
            <td style=${style}>收件人</td>
            <td style=${style}>收件地址</td>
            </tr>
            <tr>${body}</tr>
        </table>
        <p>请您及时下载数据并返还硬盘，硬盘寄回地址：江苏省南京市江北新区生物医药谷星晖路71号加速器六期3幢5层派森诺生物  联系人：付玉莹  联系电话：18297555750；</p>
        `
    } else if (deliveryMethod === '6') {
        let body = '';
        data.list.forEach((item: ObjType) => {
            body += `
            <td style=${style}>${item.cloud_name}</td>
            <td style=${style}>${item.casting_time}</td>
            <td style=${style}>${item.cloud_url}</td>
            <td style=${style}>${item.cloud_guide}</td>
            <td style=${style}>${item.remark}</td>
            `;
        })
        return `<table border="1" cellspacing="0" cellpadding="0">
            <tr>
            <td style=${style}>寄送单号</td>
            <td style=${style}>寄送日期</td>
            <td style=${style}>寄送个数</td>
            <td style=${style}>收件人</td>
            <td style=${style}>收件地址</td>
            </tr>
            <tr>${body}</tr>
        </table>`
    } else if (deliveryMethod === '3') {
        // return `
        //     <p>TOS：</p>
        //     <table border="1" cellspacing="0" cellpadding="0">
        //     <tr>
        //     <td style=${style}>类别</td>
        //     <td style=${style}>内容</td>
        //     </tr>
        //     <tr>
        //     <td style=${style}>使用教程</td>
        //     <td style=${style}><a href="https://personalbio.feishu.cn/docx/NtTAdIlLHoABzDx2THzcDUxZnZe">https://personalbio.feishu.cn/docx/NtTAdIlLHoABzDx2THzcDUxZnZe</a></td>
        //     </tr>
        //     <tr>
        //     <td style=${style}>请复制"共享链接"信息到TOS客户端输入框，点击【登入】，批量下载数据</td>
        //     <td style=${style}>${data.url}</td>
        //     </tr>
        //     <tr>
        //     <td style=${style}>授权码</td>
        //     <td style=${style}>${data.url}</td>
        //     </tr>
        //     <tr>
        //     <td style=${style}>预设TOS路径</td>
        //     <td style=${style}>${data.url}</td>
        //     </tr>
        //     <tr>
        //     <td style=${style}>过期时间</td>
        //     <td style=${style}>${data.time}</td>
        //     </tr>
        //     </table>
        //     <p>请您及时下载数据，由于存储空间有限，上传的数据我们默认为您保存7天，7天以后我们会自动清理上传的数据，如要重新下载，需要另外付费；</p>
        //     <p>上方表格是TOS下载数据需要输入的信息：下载客户端复制"共享链接"信息到输入框，点击【登入】即可进入客户端下载数据。</p>
        //     <p>下载说明：TOS客户端有Windows/Mac和Linuxs两个版本，不同版本的客户端下载及使用教程详见表格下方“在线教程”</p>
        // `;
        return `
            <p>TOS：<a href=${import.meta.env.VITE_WEBSITE_BASE_URL + '/pms/tos'}>${import.meta.env.VITE_WEBSITE_BASE_URL + '/pms/tos'}</a></p>
            <p>请您及时下载数据，由于存储空间有限，上传的数据我们默认为您保存7天，7天以后我们会自动清理上传的数据，如要重新下载，需要另外付费；</p>
            <p>上方表格是TOS下载数据需要输入的信息：下载客户端复制"共享链接"信息到输入框，点击【登入】即可进入客户端下载数据。</p>
            <p>下载说明：TOS客户端有Windows/Mac和Linuxs两个版本，不同版本的客户端下载及使用教程详见表格下方“在线教程”</p>
        `;
    } else if (deliveryMethod === '2') {
        return `<p>百度网盘：${data.link}</p>
                <p>请您及时下载数据，由于存储空间有限，上传的数据我们默认为您保存7天，7天以后我们会自动清理上传的数据，如要重新下载，需要另外付费；</p>
                `
    }
    return '';
};