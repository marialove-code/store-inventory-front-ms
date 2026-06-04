import { useMemo, useState } from 'react';

import dayjs from 'dayjs';

import { useKeeperShopStore } from '../../shared/store';

import {

  calcHotTop5,

  calcMonthRevenue,

  calcQuarterRevenue,

  calcTodayProfit,

  calcTodayStats,

  calcYearRevenue,

  getWarnProducts,

} from '../../shared/utils';



export function useHomePage() {

  const records = useKeeperShopStore((s) => s.records);

  const products = useKeeperShopStore((s) => s.products);

  const [selectedYear, setSelectedYear] = useState(dayjs().year());



  const yearOptions = useMemo(() => {

    const current = dayjs().year();

    return [current, current - 1, current - 2];

  }, []);



  const todayStats = useMemo(() => calcTodayStats(records), [records]);

  const todayProfit = useMemo(() => calcTodayProfit(records, products), [records, products]);

  const monthRevenue = useMemo(() => calcMonthRevenue(records), [records]);

  const quarterRevenue = useMemo(() => calcQuarterRevenue(records), [records]);

  const yearRevenue = useMemo(

    () => calcYearRevenue(records, selectedYear),

    [records, selectedYear]

  );

  const hotTop5 = useMemo(() => calcHotTop5(records), [records]);

  const warnProducts = useMemo(() => getWarnProducts(products), [products]);

  return {

    todayStats,

    todayProfit,

    monthRevenue,

    quarterRevenue,

    yearRevenue,

    selectedYear,

    yearOptions,

    setSelectedYear,

    hotTop5,

    warnProducts,
  };

}

