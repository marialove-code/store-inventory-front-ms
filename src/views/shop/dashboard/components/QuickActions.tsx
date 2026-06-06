import { Button, Col, Row } from 'antd';

import { PlusOutlined, ShoppingCartOutlined } from '@ant-design/icons';

import { useNavigate } from 'react-router-dom';

import elderStyles from '../../shared/elderStyles.module.css';



export function QuickActions() {

  const navigate = useNavigate();



  return (

    <Row gutter={[16, 16]} className={elderStyles.quickActionsRow}>

      <Col xs={24} sm={12}>

        <Button

          type="primary"

          size="large"

          block

          className={`shop-elder-quick-btn ${elderStyles.quickBtn}`}

          icon={<PlusOutlined />}

          onClick={() => navigate('/shop/products')}

        >

          去货品台账补货

        </Button>

      </Col>

      <Col xs={24} sm={12}>

        <Button

          type="primary"

          size="large"

          block

          className={`shop-elder-quick-btn ${elderStyles.quickBtn}`}

          icon={<ShoppingCartOutlined />}

          onClick={() => navigate('/shop/records')}

        >

          去开单记账卖货

        </Button>

      </Col>

    </Row>

  );

}

