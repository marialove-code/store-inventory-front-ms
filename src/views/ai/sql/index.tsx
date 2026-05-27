import { Col, Row, Typography } from 'antd';
import { SqlQueryInput } from './components/SqlQueryInput';
import { SqlResultView, SqlDataTable } from './components/SqlResultView';
import { useAiSqlPage } from './hooks/useAiSqlPage';
import styles from './styles.module.css';

const { Title } = Typography;

export default function AiSqlPage() {
  const page = useAiSqlPage();

  return (
    <div className={styles.pageRoot}>
      <Title level={4} className={`saas-page-header ${styles.pageTitle}`}>
        AI SQL 助手
      </Title>

      <Row gutter={[16, 16]} className={styles.layoutRow}>
        <Col xs={24} lg={10}>
          <SqlQueryInput
            query={page.query}
            thinking={page.thinking}
            onQueryChange={page.setQuery}
            onRun={(text) => {
              page.setQuery(text);
              page.runQuery(text);
            }}
          />
        </Col>
        <Col xs={24} lg={14}>
          <SqlResultView result={page.result} thinking={page.thinking} />
        </Col>
      </Row>

      <SqlDataTable result={page.result} />
    </div>
  );
}
