const printStyles = `
  @media print {
  .ant-table-cell {
        padding: 2px;
        font-weight: 400;
        color: rgba(0, 0, 0, .8);
        border: 1px solid #f0f0f0;
        border-collapse: collapse;
        border-spacing: 0;
        word-break: break-all;
        white-space: break-spaces;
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

    .ant-table-cell {
        padding: 2px;
        font-weight: 400;
        font-size: 12px;
        color: rgba(0, 0, 0, .8);
        border: 1px solid #f0f0f0;
        border-collapse: collapse;
        border-spacing: 0;
        word-break: break-all;
        white-space: break-spaces;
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
        width: calc(100% - 32px);
        min-width: calc(100% - 32px);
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
        width: calc((100% - 32px) / 3);
        min-width: calc((100% - 32px) / 3);
        font-size: 12px;
    }

    .ant-print-label {
        white-space: nowrap;
    }

    .ant-print-text {
        color: rgba(0, 0, 0, 0.6);
    }
}`;

export default printStyles;
