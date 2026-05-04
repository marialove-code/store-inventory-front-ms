import { useMemo } from 'react';
import { Card, Col, List, Row, Statistic, Tag, Typography } from 'antd';
import {
  RiseOutlined,
  DatabaseOutlined,
  WarningOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import { Line, Pie, Column } from '@ant-design/plots';
import { ADMIN_PRIMARY, ADMIN_PAGE_BG } from '../../constants/adminTheme';
import { hotPartsTop10, partsStockPie, salesTrend7d, todoList } from './mockChartData';

const { Text, Title } = Typography;

const cardStyle: React.CSSProperties = {
  borderRadius: 12,
  boxShadow: '0 1px 4px rgba(15, 25, 45, 0.06)',
  border: '1px solid rgba(230, 235, 242, 0.95)',
};

/**
 * 数据看板首页：统计卡 + 折线/饼/柱图 + 待办列表（纯展示）
 */
export default function DashboardPage() {
  const lineConfig = useMemo(
    () => ({
      data: salesTrend7d,
      xField: 'day',
      yField: 'value',
      height: 300,
      smooth: true,
      color: ADMIN_PRIMARY,
      lineStyle: { lineWidth: 2.5 },
      point: { size: 4, shape: 'circle', style: { fill: ADMIN_PRIMARY, stroke: '#fff', lineWidth: 1 } },
      axis: {
        y: { labelFormatter: (v: string) => `¥${(Number(v) / 1000).toFixed(1)}k` },
      },
    }),
    [],
  );

  const pieConfig = useMemo(
    () => ({
      data: partsStockPie,
      angleField: 'value',
      colorField: 'type',
      height: 300,
      radius: 0.88,
      innerRadius: 0.52,
      label: {
        text: 'type',
        style: { fontSize: 11, fill: '#4e5969' },
      },
      legend: { color: { position: 'right', rowPadding: 5 } },
      scale: {
        color: {
          range: ['#165DFF', '#4080FF', '#6AA1FF', '#94B8FF', '#B8CEFF', '#DCE6FF'],
        },
      },
      style: { stroke: '#fff', lineWidth: 1 },
    }),
    [],
  );

  const columnConfig = useMemo(
    () => ({
      data: hotPartsTop10,
      xField: 'name',
      yField: 'sales',
      height: 320,
      color: ADMIN_PRIMARY,
      style: { radiusTopLeft: 4, radiusTopRight: 4, maxWidth: 28 },
      axis: {
        x: { labelAutoRotate: true, labelAutoHide: true },
        y: { title: '销量（件）' },
      },
    }),
    [],
  );

  return (
    <div style={{ background: ADMIN_PAGE_BG }}>
      <Title level={4} style={{ marginTop: 0, marginBottom: 20, fontWeight: 600, color: '#1d2129' }}>
        数据看板
      </Title>

      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card styles={{ body: { padding: '20px 24px' } }} style={cardStyle} variant="borderless">
            <Statistic
              title={<Text style={{ color: '#86909c' }}>今日销售额</Text>}
              value={19520}
              prefix={<RiseOutlined style={{ color: ADMIN_PRIMARY, marginRight: 8 }} />}
              suffix="元"
              valueStyle={{ color: '#1d2129', fontWeight: 600 }}
            />
            <Text type="secondary" style={{ fontSize: 12 }}>
              较昨日 +8.2%
            </Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card styles={{ body: { padding: '20px 24px' } }} style={cardStyle} variant="borderless">
            <Statistic
              title={<Text style={{ color: '#86909c' }}>总库存数量</Text>}
              value={42860}
              prefix={<DatabaseOutlined style={{ color: ADMIN_PRIMARY, marginRight: 8 }} />}
              suffix="件"
              valueStyle={{ color: '#1d2129', fontWeight: 600 }}
            />
            <Text type="secondary" style={{ fontSize: 12 }}>
              含在途 1,240 件
            </Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card styles={{ body: { padding: '20px 24px' } }} style={cardStyle} variant="borderless">
            <Statistic
              title={<Text style={{ color: '#86909c' }}>低库存预警</Text>}
              value={37}
              prefix={<WarningOutlined style={{ color: '#ff7d00', marginRight: 8 }} />}
              suffix="SKU"
              valueStyle={{ color: '#1d2129', fontWeight: 600 }}
            />
            <Text type="secondary" style={{ fontSize: 12 }}>
              建议本周内补货
            </Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card styles={{ body: { padding: '20px 24px' } }} style={cardStyle} variant="borderless">
            <Statistic
              title={<Text style={{ color: '#86909c' }}>今日订单数</Text>}
              value={142}
              prefix={<FileTextOutlined style={{ color: ADMIN_PRIMARY, marginRight: 8 }} />}
              suffix="单"
              valueStyle={{ color: '#1d2129', fontWeight: 600 }}
            />
            <Text type="secondary" style={{ fontSize: 12 }}>
              待发货 23 单
            </Text>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} lg={16}>
          <Card title="销售趋势（近 7 天）" style={cardStyle} variant="borderless">
            <Line {...lineConfig} />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="配件库存占比" style={cardStyle} variant="borderless">
            <Pie {...pieConfig} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={14}>
          <Card title="热销配件 Top10" style={cardStyle} variant="borderless">
            <Column {...columnConfig} />
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card title="待办事项 / 待处理单据" style={cardStyle} variant="borderless">
            <List
              itemLayout="horizontal"
              dataSource={todoList}
              renderItem={(item) => (
                <List.Item style={{ padding: '12px 0', borderBlockEnd: '1px solid #f2f3f5' }}>
                  <List.Item.Meta
                    title={<Text style={{ color: '#1d2129' }}>{item.title}</Text>}
                    description={
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {item.time}
                      </Text>
                    }
                  />
                  <Tag color="processing">{item.type}</Tag>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
