import { Button, Input, Tag, Typography } from 'antd';
import { RobotOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { AI_PRODUCT_SEARCH_EXAMPLES } from '@/mock/ai';
import type { useAiProductSearch } from '../../hooks/useAiProductSearch';
import styles from './styles.module.css';

const { Text } = Typography;

type AiSearchState = ReturnType<typeof useAiProductSearch>;

interface AiProductSearchBarProps {
  ai: AiSearchState;
}

export function AiProductSearchBar({ ai }: AiProductSearchBarProps) {
  return (
    <div className={styles.aiSearchWrap}>
      <div className={styles.aiSearchHead}>
        <RobotOutlined className={styles.aiIcon} />
        <Text strong>AI 智能搜索</Text>
        <Tag color="processing" className={styles.aiTag}>
          Beta
        </Tag>
      </div>

      <div className={styles.aiInputRow}>
        <Input
          className={styles.aiInput}
          prefix={<ThunderboltOutlined style={{ color: '#1e5eff' }} />}
          placeholder={ai.placeholder}
          value={ai.query}
          onChange={(e) => ai.setQuery(e.target.value)}
          onPressEnter={() => ai.runAiSearch(ai.query)}
          allowClear
          disabled={ai.thinking}
        />
        <Button
          type="primary"
          loading={ai.thinking}
          onClick={() => ai.runAiSearch(ai.query)}
        >
          AI 搜索
        </Button>
      </div>

      <div className={styles.examples}>
        <Text type="secondary" className={styles.examplesHint}>
          点击下方示例可一键搜索：
        </Text>
        {AI_PRODUCT_SEARCH_EXAMPLES.map((ex) => (
          <Button
            key={ex}
            size="small"
            type="link"
            onClick={() => {
              ai.setQuery(ex);
              ai.runAiSearch(ex);
            }}
          >
            {ex}
          </Button>
        ))}
      </div>

      {ai.thinking && (
        <div className={styles.thinking}>
          <span className={styles.thinkingPulse} />
          <Text type="secondary">AI 正在理解您的搜索意图…</Text>
        </div>
      )}

      {!ai.thinking && ai.insight && (
        <div className={styles.insightBox}>{ai.insight}</div>
      )}
    </div>
  );
}

export default AiProductSearchBar;
