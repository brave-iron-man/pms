import { rmbCapital } from 'rmb-capital'; // 整数位到千亿，小数位到毫；也可以使用pixiu-number-toolkit库-负数是欠

// 付款方式
export const payMethod = (
    data: Record<string, any> = {}
) => {
    if (data.pay_method === '分期付款') {
        /**
         * 要变的内容：
         * 甲方把本合同金额的 100.0%即人民币贰佰肆拾元整（￥240.00）
         * 乙方账户支付剩余 0.0%的合同款项，即人民币零元整（￥0.00）
         */
        return `
            <p>分期付款</p>
            <p>
                分期付款 技术服务费由甲方分期支付给乙方，具体支付方式如下：合同签订后 5 个工作日内，甲方把本合同金额的 ${data.down_payment_ratio}%即人民币${data.down_payment_amount_upper}（￥${data.down_payment_amount}）支付到乙方账户，乙方在收到甲方项目的首付款且项目样本检测合格后正式启动项目；自乙方完成全部测序和数据分析且甲方收到乙方发送的电子版或纸质版的项目结题结果后 10 个工作日内，甲方向乙方账户支付剩余 ${data.final_payment_ratio}%的合同款项，即人民币${data.final_payment_amount_upper}（￥${data.final_payment_amount}），乙方在收到甲方全部项目款项后的 7 个工作日内将完整的测序数据和分析结果提交给甲方。
            </p>
        `;
    } else if (data.pay_method === '月付') {
        return `
            <p>月付</p>
            <p>
                月结 技术服务费用按月支付给乙方，乙方需在次月 10 日前和甲方完成对账并根据上月实际产生费用向甲方开具发票，甲方需在收到发票后的当月月底前将上月实际产生的费用支付给乙方，若甲方未在约定时间内结清相关费用，乙方有权暂停甲方所有进行中的项目，并暂停所有数据的释放，待甲方结清后再重新开启项目及数据释放。若因甲方未及时付款导致的项目周期延长及其他相关损失，由甲方自行承担。
            </p>
        `;
    } else if (data.pay_method === '一次性付款') {
        /**
         * 要变的内容：
         * 将本合同下全部款项人民币壹拾万元整（￥100000.00）
         */
        return `
            <p>一次性付款</p>
            <p>
               一次性付款 技术服务费由甲方一次性支付给乙方，具体支付方式如下：甲方应在本合同签订之日起 5 个工作日内，将本合同下全部款项人民币${data.total_amount_upper}（￥${data.total_amount}）支付至乙方账户，乙方在收到甲方全额项目款且项目样本检测合格后正式启动项目。
            </p>
            `;
    }
    return '';
};

const getResetTdStyle = () => {
    return "width: auto; text-align: center; border: 1px solid #000;"
};
// 甲乙方信息
export const getPartyInfo = (data: Record<string, any> = {}) => {
    // part_b_company-后端单词写错因涉及的范围比较多放弃更改
    const address: Record<string, string> = {
        '南京派森诺基因科技有限公司': '江苏省南京市江北新区星晖路71号加速器六期3栋5层',
        '上海派森诺生物科技股份有限公司': '上海市徐汇区银都路 218 号聚科生物园 2 号楼',
        '上海桑尼生物科技有限公司': '上海市青浦区沪青平公路3938弄163、165、166、167号三层',
    };

    return `<table style="width: auto; border-collapse: collapse; font-size: 12px; font-family: 微软雅黑; border: 1px solid #000;">
        <tbody>
            <tr>
               <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">签约信息</td>
               <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">单位名称</td>
               <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">课题组联系人</td>
               <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">项目联系人</td>
               <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">电话</td>
               <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">电子邮箱</td>
            </tr>
             <tr>
                <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">甲方信息</td>
                <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">${data.party_a_company}</td>
                <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">${data.group_director}</td>
                <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">${data.contact}</td>
                <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">${data.mobile}</td>
                <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">${data.email}</td>
             </tr>
             <tr>
                <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">乙方信息</td>
                <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">${data.part_b_company}</td>
                <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}"></td>
                <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">${data.sale_man}</td>
                <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">${data.sale_mobile}</td>
                <td colSpan="1" rowSpan="1" style="${getResetTdStyle()}">${data.sale_email}</td>
             </tr>
        </tbody>
    </table>`;
};


// 服务内容
export const getServiceContent = (data: Record<string, any> = {}) => {
    /**
     * toLocaleString只能同时处理15位整数和3位小数（小数位最多只能是3位），如果只处理整数可以到18位；
     * 示例：
     * const num = 100000111.129;
     * num.toLocaleString();
     */

    let header = '';
    let body = '';
    const columns = [
        {
            title: '产品名称',
            dataIndex: 'product_name',
        },
        {
            title: '样本数/个',
            dataIndex: 'sample_num',
            thousandsDelimiter: true
        },
        {
            title: '单价/元',
            dataIndex: 'price',
            thousandsDelimiter: true
        },
        {
            title: '提取/库检（样本数/个）',
            dataIndex: 'extract_sample_num',
            thousandsDelimiter: true
        },
        {
            title: '提取/库检（单价/元）',
            dataIndex: 'extract_price',
            thousandsDelimiter: true
        },
        {
            title: '数据量',
            dataIndex: 'require_data',
            thousandsDelimiter: true
        },
        {
            title: '数据量单位',
            dataIndex: 'unit_data',
        },
        {
            title: '总金额/元',
            dataIndex: 'project_price',
            thousandsDelimiter: true
        },
    ];

    // 表格头
    columns.forEach((item: any) => {
        header += `<td style="${getResetTdStyle()}" colSpan="1" rowSpan="1">${item.title}</td>`;
    });

    // 表格内容
    data?.projectList?.forEach((item: any) => {
        body += '<tr>';
        columns.forEach((col: any) => {
            // 千位分隔符处理
            const value = col.thousandsDelimiter ? item[col.dataIndex].toLocaleString() : item[col.dataIndex];
            body += `<td style="${getResetTdStyle()}" colSpan="1" rowSpan="1">${value}</td>`;
        });
        body += '</tr>';
    });

    return `<table style="width: auto; border-collapse: collapse; font-size: 12px; font-family: 微软雅黑; border: 1px solid #000;" >
        <tbody>
            <tr>
              ${header}
            </tr>
             ${body}
             <tr>
                <td colSpan="8" rowSpan="1" style="${getResetTdStyle()}">
                    合计： ${data.total_amount_upper}（¥${data.total_amount.toLocaleString()}）
                </td>
             </tr>
        </tbody>
    </table>`;
};
