import elderStyles from '../../shared/elderStyles.module.css';
import { formatMoney } from '../../shared/utils';

interface ProductSummaryBarProps {
  totalCostAmount: number;
  totalSaleAmount: number;
  className?: string;
}

/** 配件信息页顶部汇总：总进价、总售价 */
export function ProductSummaryBar({
  totalCostAmount,
  totalSaleAmount,
  className,
}: ProductSummaryBarProps) {
  return (
    <div className={[elderStyles.revenueBar, className].filter(Boolean).join(' ')}>
      <div>
        <div className={elderStyles.statItemLabel}>总进价</div>
        <div className={elderStyles.bigNumber}>{formatMoney(totalCostAmount)}</div>
      </div>
      <div>
        <div className={elderStyles.statItemLabel}>总售价</div>
        <div className={elderStyles.bigNumber}>{formatMoney(totalSaleAmount)}</div>
      </div>
    </div>
  );
}
