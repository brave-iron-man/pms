export const getResultData = ({ deliveryMethod, data }: ObjType) => {
    if (deliveryMethod === '云平台') {
        let body = '';
        data.list.forEach((item: ObjType) => {
            body += `
            <td style="text-align: center; padding: 0 10px;">${item.cloud_name}</td>
            <td style="text-align: center; padding: 0 10px;">${item.casting_time}</td>
            <td style="text-align: center; padding: 0 10px;">${item.cloud_url}</td>
            <td style="text-align: center; padding: 0 10px;">${item.cloud_guide}</td>
            <td style="text-align: center; padding: 0 10px;">${item.remark}</td>
            `;
        })
        return `<table border="1" cellspacing="0" cellpadding="0">
            <tr>
            <td style="text-align: center; padding: 0 10px;">云平台用户名</td>
            <td style="text-align: center; padding: 0 10px;">施放时间</td>
            <td style="text-align: center; padding: 0 10px;">云平台网址</td>
            <td style="text-align: center; padding: 0 10px;">云平台操作指南</td>
            <td style="text-align: center; padding: 0 10px;">备注</td>
            </tr>
            <tr>${body}</tr>
        </table>`
    } else if (deliveryMethod === '硬盘') {
        let body = '';
        data.list.forEach((item: ObjType) => {
            body += `
            <td style="text-align: center; padding: 0 10px;">${item.cloud_name}</td>
            <td style="text-align: center; padding: 0 10px;">${item.casting_time}</td>
            <td style="text-align: center; padding: 0 10px;">${item.cloud_url}</td>
            <td style="text-align: center; padding: 0 10px;">${item.cloud_guide}</td>
            <td style="text-align: center; padding: 0 10px;">${item.remark}</td>
            <td style="text-align: center; padding: 0 10px;">${item.remark}</td>
            <td style="text-align: center; padding: 0 10px;">${item.remark}</td>
            `;
        })
        return `<table border="1" cellspacing="0" cellpadding="0">
            <tr>
            <td style="text-align: center; padding: 0 10px;">硬盘编号</td>
            <td style="text-align: center; padding: 0 10px;">硬盘类型</td>
            <td style="text-align: center; padding: 0 10px;">派森诺硬盘编号</td>
            <td style="text-align: center; padding: 0 10px;">寄送单号</td>
            <td style="text-align: center; padding: 0 10px;">寄送日期</td>
            <td style="text-align: center; padding: 0 10px;">收件人</td>
            <td style="text-align: center; padding: 0 10px;">收件地址</td>
            </tr>
            <tr>${body}</tr>
        </table>
        <p>请您及时下载数据并返还硬盘，硬盘寄回地址：江苏省南京市江北新区生物医药谷星晖路71号加速器六期3幢5层派森诺生物  联系人：付玉莹  联系电话：18297555750；</p>
        `
    } else if (deliveryMethod === '返样') {
        let body = '';
        data.list.forEach((item: ObjType) => {
            body += `
            <td style="text-align: center; padding: 0 10px;">${item.cloud_name}</td>
            <td style="text-align: center; padding: 0 10px;">${item.casting_time}</td>
            <td style="text-align: center; padding: 0 10px;">${item.cloud_url}</td>
            <td style="text-align: center; padding: 0 10px;">${item.cloud_guide}</td>
            <td style="text-align: center; padding: 0 10px;">${item.remark}</td>
            `;
        })
        return `<table border="1" cellspacing="0" cellpadding="0">
            <tr>
            <td style="text-align: center; padding: 0 10px;">寄送单号</td>
            <td style="text-align: center; padding: 0 10px;">寄送日期</td>
            <td style="text-align: center; padding: 0 10px;">寄送个数</td>
            <td style="text-align: center; padding: 0 10px;">收件人</td>
            <td style="text-align: center; padding: 0 10px;">收件地址</td>
            </tr>
            <tr>${body}</tr>
        </table>`
    } else if (deliveryMethod === 'TOS') {
        return `
            <table border="1" cellspacing="0" cellpadding="0">
            <tr>
            <td style="text-align: center; padding: 0 10px;">类别</td>
            <td style="text-align: center; padding: 0 10px;">内容</td>
            </tr>
            <tr>
            <td style="text-align: center; padding: 0 10px;">使用教程</td>
            <td style="text-align: center; padding: 0 10px;">${data.url}</td>
            </tr>
            <tr>
            <td style="text-align: center; padding: 0 10px;">请复制"共享链接"信息到TOS客户端输入框，点击【登入】，批量下载数据</td>
            <td style="text-align: center; padding: 0 10px;">${data.url}</td>
            </tr>
            <tr>
            <td style="text-align: center; padding: 0 10px;">授权码</td>
            <td style="text-align: center; padding: 0 10px;">${data.url}</td>
            </tr>
            <tr>
            <td style="text-align: center; padding: 0 10px;">预设TOS路径</td>
            <td style="text-align: center; padding: 0 10px;">${data.url}</td>
            </tr>
            <tr>
            <td style="text-align: center; padding: 0 10px;">过期时间</td>
            <td style="text-align: center; padding: 0 10px;">${data.time}</td>
            </tr>
            </table>
            <p>请您及时下载数据，由于存储空间有限，上传的数据我们默认为您保存7天，7天以后我们会自动清理上传的数据，如要重新下载，需要另外付费；</p>
            <p>上方表格是TOS下载数据需要输入的信息：下载客户端复制"共享链接"信息到输入框，点击【登入】即可进入客户端下载数据。</p>
            <p>下载说明：TOS客户端有Windows/Mac和Linuxs两个版本，不同版本的客户端下载及使用教程详见表格下方“在线教程”</p>
        `;
    } else if (deliveryMethod === '百度网盘') {
        return `<p>百度网盘：${data.url}</p>
                <p>请您及时下载数据，由于存储空间有限，上传的数据我们默认为您保存7天，7天以后我们会自动清理上传的数据，如要重新下载，需要另外付费；</p>
                `
    }
    return '';
};