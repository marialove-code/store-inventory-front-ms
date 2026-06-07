import { Button, Input, Typography } from 'antd';
import { DownOutlined, SendOutlined } from '@ant-design/icons';
import { APP_ASSISTANT_NAME, APP_TITLE } from '@/constants';
import { AssistantAvatar } from './AssistantAvatar';
import { useAiChat } from './hooks/useAiChat';
import { useAiChatPanel } from './hooks/useAiChatPanel';
import styles from './AiChatFloat.module.css';

const { Text } = Typography;

/** 全局悬浮 AI 客服（mock 对话） */
export default function AiChatFloat() {
  const panel = useAiChatPanel();
  const chat = useAiChat();

  return (
    <div className={styles.floatRoot}>
      {panel.panelMounted && (
        <div
          className={`${styles.panelWrap} ${panel.panelActive ? styles.panelWrapVisible : ''}`}
          role="dialog"
          aria-label={APP_ASSISTANT_NAME}
          aria-hidden={!panel.open}
        >
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div className={styles.headerBrand}>
                <div className={styles.headerAvatar}>
                  <AssistantAvatar size={32} />
                </div>
                <div>
                  <Text className={styles.panelTitle}>{APP_ASSISTANT_NAME}</Text>
                  <Text className={styles.panelSubtitle}>{APP_TITLE} · 智能助手演示</Text>
                </div>
              </div>
              <button
                type="button"
                className={styles.headerCloseBtn}
                onClick={panel.closePanel}
                aria-label="收起对话"
              >
                <DownOutlined />
              </button>
            </div>

            <div className={styles.quickRow}>
              {chat.quickQuestions.map((q) => (
                <Button
                  key={q.key}
                  size="small"
                  className={styles.quickBtn}
                  onClick={() => chat.sendMessage(q.query)}
                >
                  {q.label}
                </Button>
              ))}
            </div>

            <div className={styles.messageList}>
              {chat.messages.map((msg) =>
                msg.role === 'user' ? (
                  <div key={msg.id} className={styles.bubbleUser}>
                    {msg.content}
                  </div>
                ) : (
                  <div key={msg.id} className={styles.bubbleBot}>
                    <span className={styles.bubbleAvatar}>
                      <AssistantAvatar size={18} />
                    </span>
                    <span className={styles.bubbleContent}>
                      {msg.typing && !msg.content ? (
                        <span className={styles.typingDots}>
                          <span />
                          <span />
                          <span />
                        </span>
                      ) : (
                        msg.content
                      )}
                    </span>
                  </div>
                )
              )}
            </div>

            <div className={styles.inputRow}>
              <Input
                placeholder={`问${APP_ASSISTANT_NAME}：如何查看库存？`}
                value={chat.input}
                onChange={(e) => chat.setInput(e.target.value)}
                onPressEnter={() => chat.sendMessage(chat.input)}
                allowClear
              />
              <Button
                type="primary"
                icon={<SendOutlined />}
                onClick={() => chat.sendMessage(chat.input)}
              />
            </div>
          </div>
        </div>
      )}

      <div className={styles.launcherWrap}>
        {!panel.open && (
          <span className={styles.launcherHint} aria-hidden>
            {APP_ASSISTANT_NAME}
          </span>
        )}
        <button
          type="button"
          className={`${styles.launchBtn} ${panel.open ? styles.launchBtnOpen : ''}`}
          aria-label={panel.open ? `收起${APP_ASSISTANT_NAME}` : `打开${APP_ASSISTANT_NAME}`}
          aria-expanded={panel.open}
          onClick={panel.togglePanel}
        >
          <span className={styles.launcherRing} aria-hidden />
          <span className={`${styles.launcherIcon} ${panel.open ? styles.launcherIconMinimize : ''}`}>
            {panel.open ? <DownOutlined /> : <AssistantAvatar size={30} />}
          </span>
        </button>
      </div>
    </div>
  );
}
