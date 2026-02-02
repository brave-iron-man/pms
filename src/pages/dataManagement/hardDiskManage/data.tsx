import { tabsStore } from '@/stores';

const TITLE_MAP: ObjType = {
    '1': {
        name: '返还单号',
    },
    '2': {
        name: '寄送单号',
    },
};

export const columns = (tag: '1' | '2' | '3' | '4') => {
    const storageColumn = [
        {
            title: '硬盘编号',
            dataIndex: 'code',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '派森诺硬盘编号',
            dataIndex: 'psn_code',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '销售区域',
            dataIndex: 'sale_area',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '硬盘类型',
            dataIndex: 'type',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '硬盘品牌',
            dataIndex: 'brand',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '客户地址',
            dataIndex: 'customer_addr',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售姓名',
            dataIndex: 'sales_name',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售地址',
            dataIndex: 'sales_addr',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: TITLE_MAP[tag].name,
            // dataIndex: "insert_time",
            // props: {
            //   tableName: "p_settlementchangetask",
            //   singleSearch: true,
            // },
            width: 120,
        },
        {
            title: '操作人',
            dataIndex: 'update_username',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '操作时间',
            dataIndex: 'update_time',
            props: {
                tableName: 'm_harddisk',
                showTime: true,
            },
            width: 120,
        },
    ];

    const hardDiskColumn = [
        {
            title: '硬盘状态',
            dataIndex: 'status',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '硬盘编号',
            dataIndex: 'code',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '派森诺硬盘编号',
            dataIndex: 'psn_code',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '销售区域',
            dataIndex: 'sale_area',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '硬盘类型',
            dataIndex: 'type',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 150,
        },
        {
            title: '硬盘品牌',
            dataIndex: 'brand',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 160,
        },
        {
            title: '客户地址',
            dataIndex: 'customer_addr',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售姓名',
            dataIndex: 'sales_name',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售地址',
            dataIndex: 'sales_addr',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '寄送单号',
            dataIndex: 'send_code',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '操作人',
            dataIndex: 'update_username',
            props: {
                tableName: 'p_diskrecord',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '操作时间',
            dataIndex: 'update_time',
            props: {
                tableName: 'p_diskrecord',
                showTime: true,
            },
            width: 120,
        },
    ];

    const abnormalColumn = [
        {
            title: '结算状态',
            dataIndex: 'settle_status',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '异常原因',
            dataIndex: 'reason',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '硬盘编号',
            dataIndex: 'code',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '派森诺硬盘编号',
            dataIndex: 'psn_code',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 180,
        },
        {
            title: '销售区域',
            dataIndex: 'sale_area',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '硬盘类型',
            dataIndex: 'type',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '硬盘品牌',
            dataIndex: 'brand',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '客户姓名',
            dataIndex: 'customer_name',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '客户地址',
            dataIndex: 'customer_addr',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售姓名',
            dataIndex: 'sales_name',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '销售地址',
            dataIndex: 'sales_addr',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '寄送单号',
            dataIndex: 'send_code',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '开题单号',
            dataIndex: 'task_code',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '操作人',
            dataIndex: 'update_username',
            props: {
                tableName: 'm_harddisk',
                singleSearch: true,
            },
            width: 120,
        },
        {
            title: '操作时间',
            dataIndex: 'update_time',
            props: {
                tableName: 'm_harddisk',
                showTime: true,
            },
            width: 120,
        },
    ];

    const COLUMN_MAP: ObjType = {
        '1': storageColumn,
        '2': storageColumn,
        '3': hardDiskColumn,
        '4': abnormalColumn,
    };

    return COLUMN_MAP[tag] || storageColumn;
};
