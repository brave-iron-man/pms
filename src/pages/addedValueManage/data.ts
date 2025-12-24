// 页面状态
export const operateType: Record<string, number> = {
    apply: 1020,
    review: 1021,
    changeApply: 1022,
    changeReview: 1023,
    disabledApply: 1024,
    disabledReview: 1025,
};

// // 增值启用申请、变更申请、审核、变更审核详情页名称
// export const detailMap: Record<string, string> = {
//     apply: "addValueApplyDetail",
//     review: "addValueReviewDetail",
//     changeApply: "addValueChangeApplyDetail",
//     changeReview: "addValueChangeReviewDetail",
// };

export const pageDetailMap: ObjType = {
    business: {
        apply: "addValueApplyDetail",
        review: "addValueReviewDetail",
        changeApply: "addValueChangeApplyDetail",
        changeReview: "addValueChangeReviewDetail",
    },
    sale: {
        apply: "saleAddValueApplyDetail",
        review: "saleAddValueReviewDetail",
        changeApply: "saleAddValueChangeApplyDetail",
        changeReview: "saleAddValueChangeReviewDetail",
    }
};

// // 增值数据-增值活动管理、预增值管理、增值启用管理、增值禁用管理详情页名称
// export const detailDataMap: Record<string, string> = {
//     // '-1': 'addValueDataActivityDetail',
//     // 0: 'addValueDataPreviewDetail',
//     // 1: 'addValueDataInvocationDetail',
//     // 2: 'addValueDataDisabledDetail',
//     0: 'addValueDataActivityDetail',
//     1: 'addValueDataPreviewAdvanceEnableDetail',
//     2: 'addValueDataPreviewEnableDetail',
//     3: 'addValueDataInvocationDetail',
//     4: 'addValueDataDisabledDetail'
// };

export const pageDetailDataMap: ObjType = {
    business: {
        0: 'addValueDataActivityDetail',
        1: 'addValueDataPreviewAdvanceEnableDetail',
        2: 'addValueDataPreviewEnableDetail',
        3: 'addValueDataInvocationDetail',
        4: 'addValueDataDisabledDetail'
    },
    sale: {
        0: 'saleAddValueDataActivityDetail',
        // 1: 'saleAddValueDataPreviewAdvanceEnableDetail',
        // 2: 'saleAddValueDataPreviewEnableDetail',
        3: 'saleAddValueDataInvocationDetail',
    }
};

