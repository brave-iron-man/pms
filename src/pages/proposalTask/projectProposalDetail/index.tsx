import React, { Fragment, useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { Form, Row, Col, Input } from 'antd';
import dayjs from 'dayjs';
import Collapse from '@/components/collapse';
import HeaderDetail from '@/components/headerDetail';
import ExcelModal from '@/components/baseUniver/excelModal';
import Button from './button';
import SubprojectTable from './subprojectTable';
import ProposalInfo from './proposalInfo';
import AnalysisInfo from './analysisInfo';
import SampleList from './sampleList';
import request, { apiMap } from '@/server';
import { headerStyle, contractData, subProjectData, collapseStyle } from './data';

interface Props {
    disabled: boolean; // true-禁用、false-正常
    type: string; //
    subType?: string; //
    state: number; // 0-高通量、1-蛋白代谢、2-基因工程、3-仅测序、4-仅分析、5-仅收费、6-重结算
}
const Index = ({ disabled = false, type, state = 0 }: Props) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (!disabled) {
            const now = dayjs();
            if (state === 4) {
                form.setFieldValue('analysis_start_time', now);
                form.setFieldValue('task_time', now.format('YYYY-MM-DD HH:mm:ss'));
            } else {
                form.setFieldValue('task_time', now);
                if (state === 5) {
                    form.setFieldValue('project_cycle', '0');
                    form.setFieldValue('deadline', now.format('YYYY-MM-DD HH:mm:ss'));
                }
            }
        }
    }, []);

    useEffect(() => {
        // genProposalInfo();
    }, []);

    // 生成开题单信息
    const genProposalInfo = async () => {
        const { data, status, msg } = await request.post(apiMap.genProposalInfo, {
            ids: [],
            project_code: '',
        });
        if (status.value === 200) {
        } else {
            console.log(msg);
        }
    };

    // 获取开题单详情
    const getProposalInfo = async () => {
        const { data, status, msg } = await request.post(apiMap.getProposalInfo, {
            id: '',
        });
        if (status.value === 200) {
        } else {
            console.log(msg);
        }
    };

    return (
        <div className="detail-container">
            <ExcelModal />
            <HeaderDetail title="开题单详情" containerStyle={headerStyle}>
                <Button state={state} />
            </HeaderDetail>
            <Form form={form} layout="vertical" wrapperCol={{ span: 23 }}>
                <Collapse
                    defaultActiveKey={['1', '2', '3', '4', '5']}
                    items={[
                        {
                            key: '1',
                            label: '合同信息',
                            style: collapseStyle,
                            children: (
                                <Row>
                                    {contractData.map((item) => {
                                        const { props, ...rest } = item;
                                        return (
                                            <Col span={6} key={item.name}>
                                                <Form.Item {...rest}>
                                                    <Input {...props} disabled={true} />
                                                </Form.Item>
                                            </Col>
                                        );
                                    })}
                                </Row>
                            ),
                        },
                        {
                            key: '2',
                            label: '子项目信息',
                            style: collapseStyle,
                            children: (
                                <Fragment>
                                    <Row>
                                        {subProjectData.map((item) => {
                                            const { props, ...rest } = item;
                                            return (
                                                <Col span={6} key={item.name}>
                                                    <Form.Item {...rest}>
                                                        <Input {...props} disabled={true} />
                                                    </Form.Item>
                                                </Col>
                                            );
                                        })}
                                    </Row>
                                    <SubprojectTable disabled={disabled} form={form} />
                                </Fragment>
                            ),
                        },
                        {
                            key: '3',
                            label: '开题信息',
                            style: collapseStyle,
                            children: <ProposalInfo form={form} disabled={disabled} state={state} />,
                        },
                        ...(state === 5 || state === 6
                            ? []
                            : [
                                  {
                                      key: '4',
                                      label: '分析信息',
                                      style: collapseStyle,
                                      children: <AnalysisInfo form={form} disabled={disabled} state={state} />,
                                  },
                                  {
                                      key: '5',
                                      label: '样本信息',
                                      style: collapseStyle,
                                      children: <SampleList disabled={disabled} state={state} />,
                                  },
                              ]),
                    ]}
                />
            </Form>
        </div>
    );
};
export default observer(Index);
