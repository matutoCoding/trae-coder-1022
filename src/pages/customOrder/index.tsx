import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { customOrders } from '@/data/products';
import { CustomOrder } from '@/types';

const orderStatusList = [
  { id: 'all', name: '全部' },
  { id: 'pending', name: '待确认' },
  { id: 'in_progress', name: '进行中' },
  { id: 'completed', name: '已完成' },
  { id: 'delivered', name: '已交付' },
  { id: 'cancelled', name: '已取消' }
];

const CustomOrderPage: React.FC = () => {
  const [activeStatus, setActiveStatus] = useState('all');

  const filteredOrders = useMemo(() => {
    return customOrders.filter(order => {
      return activeStatus === 'all' || order.status === activeStatus;
    });
  }, [activeStatus]);

  const getStatusText = (status: CustomOrder['status']) => {
    const map = {
      pending: '待确认', in_progress: '进行中', completed: '已完成', 
      delivered: '已交付', cancelled: '已取消'
    };
    return map[status];
  };

  const handleOrderClick = (order: CustomOrder) => {
    console.log('[CustomOrder] 点击订单:', order.orderNo);
    Taro.showModal({
      title: `订单 ${order.orderNo}`,
      content: `客户：${order.customerName}\n\n产品：${order.productType}\n\n纹样：${order.patternName}\n\n尺寸：${order.size}\n\n颜色：${order.color}\n\n数量：${order.quantity}\n\n总价：¥${order.price}\n\n客户需求：${order.requirements}\n\n备注：${order.notes}`,
      showCancel: false,
      confirmText: '知道了'
    });
  };

  const handleUpdateProgress = (order: CustomOrder) => {
    console.log('[CustomOrder] 更新进度:', order.orderNo);
    Taro.showToast({
      title: '更新进度功能',
      icon: 'none'
    });
  };

  const handleContactCustomer = (order: CustomOrder) => {
    console.log('[CustomOrder] 联系客户:', order.customerName);
    Taro.showToast({
      title: `联系 ${order.customerName}`,
      icon: 'none'
    });
  };

  const handleAddOrder = () => {
    console.log('[CustomOrder] 新增订单');
    Taro.showToast({
      title: '新增订单功能',
      icon: 'none'
    });
  };

  const statusCounts = useMemo(() => {
    return {
      all: customOrders.length,
      pending: customOrders.filter(o => o.status === 'pending').length,
      in_progress: customOrders.filter(o => o.status === 'in_progress').length,
      completed: customOrders.filter(o => o.status === 'completed').length,
      delivered: customOrders.filter(o => o.status === 'delivered').length,
      cancelled: customOrders.filter(o => o.status === 'cancelled').length
    };
  }, []);

  const pendingAmount = customOrders
    .filter(o => o.status === 'pending')
    .reduce((sum, o) => sum + o.price * o.quantity, 0);

  return (
    <View className={styles.container}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>定制订单</Text>
        <Text className={styles.pageSubtitle}>管理服饰家纺定制订单与生产进度</Text>
      </View>

      <View className={styles.statsRow}>
        <View className={styles.statCard}>
          <Text className={styles.statCount}>{statusCounts.pending}</Text>
          <Text className={styles.statLabel}>待确认</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statCount}>{statusCounts.in_progress}</Text>
          <Text className={styles.statLabel}>进行中</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statCount}>{statusCounts.completed}</Text>
          <Text className={styles.statLabel}>已完成</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statCount}>¥{pendingAmount}</Text>
          <Text className={styles.statLabel}>待收款</Text>
        </View>
      </View>

      <ScrollView className={styles.filterTabs} scrollX showScrollbar={false}>
        {orderStatusList.map(status => (
          <View
            key={status.id}
            className={classnames(styles.filterTab, activeStatus === status.id && styles.active)}
            onClick={() => setActiveStatus(status.id)}
          >
            {status.name} ({statusCounts[status.id as keyof typeof statusCounts]})
          </View>
        ))}
      </ScrollView>

      {filteredOrders.length > 0 ? (
        <View className={styles.orderList}>
          {filteredOrders.map(order => (
            <View
              key={order.id}
              className={styles.orderCard}
              onClick={() => handleOrderClick(order)}
            >
              <View className={styles.orderHeader}>
                <Text className={styles.orderNo}>{order.orderNo}</Text>
                <Text className={classnames(styles.orderStatus, styles[order.status])}>
                  {getStatusText(order.status)}
                </Text>
              </View>

              <View className={styles.orderContent}>
                <Image
                  className={styles.orderImage}
                  src={order.imageUrls[0]}
                  mode='aspectFill'
                  onError={(e) => console.error('[CustomOrder] 图片加载失败:', e.detail)}
                />
                <View className={styles.orderInfo}>
                  <Text className={styles.orderTitle}>{order.productType}</Text>
                  <Text className={styles.orderCustomer}>
                    {order.customerName} · {order.customerPhone}
                  </Text>
                  <View className={styles.orderDetails}>
                    <Text className={styles.detailTag}>{order.patternName}</Text>
                    <Text className={styles.detailTag}>{order.size}</Text>
                    <Text className={styles.detailTag}>{order.color}</Text>
                    <Text className={styles.detailTag}>x{order.quantity}</Text>
                  </View>
                  <View className={styles.orderMeta}>
                    <Text className={styles.orderPrice}>¥{order.price}</Text>
                    <Text className={styles.orderDate}>{order.createTime}</Text>
                  </View>
                </View>
              </View>

              {order.status === 'in_progress' && (
                <View className={styles.progressSection}>
                  <View className={styles.progressLabel}>
                    <Text>生产进度</Text>
                    <Text>{order.progress}%</Text>
                  </View>
                  <View className={styles.progressBar}>
                    <View
                      className={styles.progressFill}
                      style={{ width: `${order.progress}%` }}
                    />
                  </View>
                </View>
              )}

              <View className={styles.orderFooter}>
                <Text className={styles.orderExpect}>
                  预计交付：{order.expectedTime}
                </Text>
                <View className={styles.actionButtons}>
                  {order.status === 'in_progress' && (
                    <Button
                      className={classnames(styles.actionBtn, styles.secondary)}
                      onClick={(e) => { e.stopPropagation(); handleContactCustomer(order); }}
                    >
                      联系客户
                    </Button>
                  )}
                  {order.status === 'pending' && (
                    <Button
                      className={classnames(styles.actionBtn, styles.primary)}
                      onClick={(e) => { e.stopPropagation(); handleUpdateProgress(order); }}
                    >
                      确认订单
                    </Button>
                  )}
                  {order.status === 'in_progress' && (
                    <Button
                      className={classnames(styles.actionBtn, styles.primary)}
                      onClick={(e) => { e.stopPropagation(); handleUpdateProgress(order); }}
                    >
                      更新进度
                    </Button>
                  )}
                </View>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>📋</Text>
          <Text className={styles.emptyText}>暂无该状态的订单</Text>
        </View>
      )}

      <Button className={styles.addButton} onClick={handleAddOrder}>
        <Text className={styles.addIcon}>+</Text>
      </Button>
    </View>
  );
};

export default CustomOrderPage;
