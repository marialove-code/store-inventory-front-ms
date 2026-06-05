import { Card, Tag } from 'antd';
import { useNavigate } from 'react-router-dom';
import type { KeeperProduct } from '../../shared/types';
import homeStyles from '../home.module.css';

interface StockWarnListProps {
  list: KeeperProduct[];
}

export function StockWarnList({ list }: StockWarnListProps) {
  const navigate = useNavigate();

  return (
    <Card
      bordered={false}
      className={`${homeStyles.panelCard} ${homeStyles.panelFill}`}
      title="库存预警（库存不足商品）"
      extra={
        <span className={homeStyles.panelHeaderExtra}>共 {list.length} 个商品库存不足</span>
      }
    >
      <div className={homeStyles.warnBodyWrap}>
        {list.length === 0 ? (
          <div className={homeStyles.warnEmpty}>暂无缺货商品</div>
        ) : (
          <div className={homeStyles.warnList}>
            {list.map((item) => (
              <div key={item.id} className={homeStyles.warnItem}>
                <div className={homeStyles.warnThumb}>{item.productName.slice(0, 1)}</div>
                <div className={homeStyles.warnMain}>
                  <div className={homeStyles.warnName}>{item.productName}</div>
                  <div className={homeStyles.warnMeta}>
                    商品编码：{item.productCode}
                    <br />
                    规格：{item.spec}
                  </div>
                </div>
                <div className={homeStyles.warnRight}>
                  <div className={homeStyles.warnStock}>剩余 {item.stock} 件</div>
                  <div className={homeStyles.warnWarnLine}>最低库存：{item.stockWarn} 件</div>
                  <Tag color="error">库存不足</Tag>
                </div>
              </div>
            ))}
          </div>
        )}
        <a
          className={homeStyles.warnFooterLink}
          onClick={() => navigate('/shop/products')}
        >
          查看全部库存预警 →
        </a>
      </div>
    </Card>
  );
}
