import { Col, Row, Spin, Typography } from 'antd';
import { OpsLogList } from './components/OpsLogList';
import { OpsAnalysisPanel } from './components/OpsAnalysisPanel';
import { useAiOpsPage } from './hooks/useAiOpsPage';
import styles from './styles.module.css';

const { Title } = Typography;

export default function AiOpsPage() {
  const page = useAiOpsPage();

  return (
    <Spin spinning={page.loading}>
    <div className={styles.pageRoot}>
      <Title level={4} className={`saas-page-header ${styles.pageTitle}`}>
        AI 运维助手
      </Title>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={10}>
          <OpsLogList
            logs={page.logs}
            selectedId={page.selectedId}
            onSelect={page.setSelectedId}
          />
        </Col>
        <Col xs={24} lg={14}>
          <OpsAnalysisPanel log={page.selected} />
        </Col>
      </Row>
    </div>
    </Spin>
  );
}
