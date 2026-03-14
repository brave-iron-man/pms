const printStyles = `
  @media print {
    #ant-print-content {
        width: 1200px;
        min-width: 1200px;
    }

    .ant-print-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 60px;
        padding: 0 16px;
        border-radius: 4px 4px 0 0;
        background-color: #ECF3F7;
    }

    .ant-print-logo {
        width: 102px;
    }

    .ant-print-info {
        display: flex;
        flex-direction: column;
        text-align: center;
    }

    .ant-print-type {
        margin-bottom: 5px;
        line-height: 1;
        font-size: 18px;
        font-family: "PingFangSC";
        color: rgba(0, 0, 0, 0.8);
    }

    .ant-print-number {
        padding-left: 16px;
        padding-right: 16px;
        border-left: 1px solid #C7CCD1;
        font-size: 14px;
        font-family: "PingFangSC";
        color: rgba(0, 0, 0, 0.8);
    }

    .ant-print-number:first-child {
        padding-left: 0;
        border-left: none;
    }

    .ant-print-number:last-child {
        padding-right: 0;
    }

    .ant-print-operate {
        display: flex;
        align-items: center;
        width: 196px;
        min-width: 196px;
    }

    .ant-print-btn {
        margin-left: 16px;
        border: 1px solid #4099ff !important;
        background-color: transparent;
    }

    .ant-print-section {
        padding: 0 16px;
    }

    .ant-print-bar {
        display: flex;
        align-items: center;
        height: 38px;
        white-space: nowrap;
    }

    .ant-print-title {
        padding-left: 8px;
        line-height: 1;
        font-size: 14px;
        font-family: "PingFangSC";
        color: rgba(0, 0, 0, 0.8);
        border-left: 2px solid #4099FF;
    }

    .ant-print-border {
        padding: 8px 0;
        border-top: 1px solid #F2F4F5;
        border-bottom: 1px solid #F2F4F5
    }

    .ant-print-top {
        display: flex;
        flex-wrap: wrap;
        width: 1168px;
        min-width: 1168px;
    }

    .ant-print-block,
    .ant-print-textarea {
        display: flex;
        margin-top: 8px;
        margin-bottom: 4px;
        padding-left: 8px;
        font-size: 12px;
        font-family: "PingFangSC";
        color: rgba(0, 0, 0, 0.8);
        word-break: break-all;
        box-sizing: border-box;
    }

    .ant-print-block {
        width: calc(1168px / 3);
        min-width: calc(1168px / 3);
        font-size: 12px;
    }

    .ant-print-label {
        white-space: nowrap;
    }

    .ant-print-text {
        color: rgba(0, 0, 0, 0.6);
    }

    .ant-print-download {
        margin-left: 8px;
    }

    .ant-print-img-list {
        display: flex;
        flex-wrap: wrap;
        margin-top: 8px;
        padding-left: 8px;

    }

    .ant-print-img-block {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 70px;
        height: 70px;
        margin-right: 16px;
        margin-bottom: 8px;
        border: 1px solid #DCDFE6;
        box-sizing: border-box;
    }

    .ant-print-img {
        position: static;
        display: block;
        width: 62px;
        height: 62px;
        object-fit: cover;
    }

    .ant-print-mask {
        display: none;
        align-items: center;
        justify-content: center;
        position: absolute;
        left: 0;
        top: 0;
        width: 68px;
        height: 68px;
        z-index: 99;
        background-color: rgba(0, 0, 0, .4);
    }

    .ant-print-icon {
        font-size: 14px;
        color: #fff;
        cursor: pointer;
    }

    .ant-print-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20px;
        font-size: 12px;
        font-family: "PingFangSC";
    }

    .ant-print-address {
        display: flex;
        align-items: center;
        margin: 8px 0;
    }

    .ant-print-qrcode {
        width: 76px;
    }

    .ant-empty {
        margin-block: 32px;
        margin-inline: 8px;
        font-size: 14px;
        color: rgba(0, 0, 0, 0.25);
        text-align: center;
    }

    table {
        width: 100%;
        border: 1px solid #f0f0f0;
        border-collapse: collapse;
        border-spacing: 0;
        margin-bottom: 16px;
    }

    .ant-table-thead th {
        background-color: #fafafa;
    }
    
    .ant-modal-content {
        min-width: 1200px;
    }

    .ant-table-cell {
        padding: 2px;
        font-size: 12px;
        font-weight: 400;
        color: rgba(0, 0, 0, .8);
        border: 1px solid #f0f0f0;
        border-collapse: collapse;
        border-spacing: 0;
        word-break: break-all;
        white-space: break-spaces;
    }
}`;

export default printStyles;
