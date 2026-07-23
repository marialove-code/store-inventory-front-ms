import { Button, Input, Segmented, Space, Tag, Typography } from 'antd';
import { RobotOutlined, ThunderboltOutlined } from '@ant-design/icons';
import {
  AI_PRODUCT_ES_EXAMPLES,
  AI_PRODUCT_SEARCH_EXAMPLES,
  AI_PRODUCT_SEMANTIC_EXAMPLES,
} from '@/mock/ai';
import type { AiSearchMode, useAiProductSearch } from '../../hooks/useAiProductSearch';
import styles from './styles.module.css';

const { Text } = Typography;

type AiSearchState = ReturnType<typeof useAiProductSearch>;

interface AiProductSearchBarProps {
  ai: AiSearchState;
}

function examplesFor(mode: AiSearchMode): string[] {
  if (mode === 'semantic') return AI_PRODUCT_SEMANTIC_EXAMPLES;
  if (mode === 'es') return AI_PRODUCT_ES_EXAMPLES;
  return AI_PRODUCT_SEARCH_EXAMPLES;
}

function thinkingFor(mode: AiSearchMode): string {
  if (mode === 'semantic') return '正在做语义匹配与推荐说明…';
  if (mode === 'es') return '正在用 Elasticsearch 做关键词检索…';
  return 'AI 正在理解您的搜索意图…';
}

function searchButtonLabel(mode: AiSearchMode): string {
  if (mode === 'semantic') return '语义搜索';
  if (mode === 'es') return 'ES 搜索';
  return 'AI 搜索';
}

export function AiProductSearchBar({ ai }: AiProductSearchBarProps) {
  const examples = examplesFor(ai.mode);
  const thinkingText = thinkingFor(ai.mode);

  return (
    <div className={styles.aiSearchWrap}>
      <div className={styles.aiSearchHead}>
        <RobotOutlined className={styles.aiIcon} />
        <Text strong>智能搜索</Text>
        <Tag color="processing" className={styles.aiTag}>
          Beta
        </Tag>
        <Segmented
          size="small"
          value={ai.mode}
          onChange={(v) => ai.switchMode(v as AiSearchMode)}
          options={[
            { label: '条件智搜', value: 'parse' },
            { label: '语义搜索', value: 'semantic' },
            { label: 'ES 关键词', value: 'es' },
          ]}
          disabled={ai.thinking}
        />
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
        <Space>
          <Button type="primary" loading={ai.thinking} onClick={() => ai.runAiSearch(ai.query)}>
            {searchButtonLabel(ai.mode)}
          </Button>
          {ai.mode === 'semantic' && (
            <Button loading={ai.reindexLoading} onClick={() => ai.reindexEmbedding()}>
              重建向量索引
            </Button>
          )}
          {ai.mode === 'es' && (
            <Button loading={ai.reindexLoading} onClick={() => ai.reindexEs()}>
              重建 ES 索引
            </Button>
          )}
        </Space>
      </div>

      <div className={styles.examples}>
        <Text type="secondary" className={styles.examplesHint}>
          点击下方示例可一键搜索：
        </Text>
        {examples.map((ex) => (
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
          <Text type="secondary">{thinkingText}</Text>
        </div>
      )}

      {!ai.thinking && ai.insight && <div className={styles.insightBox}>{ai.insight}</div>}
    </div>
  );
}

export default AiProductSearchBar;
