import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useAppStore } from '@/store';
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
  const orders = useAppStore((state) => state.orders);
  const advanceOrderStatus = useAppStore((state) => state.advanceOrderStatus);
  const [activeStatus, setActiveStatus] = useState('all');

  useDidShow(() => {
    console.log('[CustomOrder] 页面显示，当前订单数量:', orders.length);
  });

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      return activeStatus === 'all' || order.status === activeStatus;
    });
  }, [orders, activeStatus]);

  const getStatusText = (status: CustomOrder['status']) => {
    const map = {
      pending: '待确认', in_progress: '进行中', completed: '已完成', 
      delivered: '已交付', cancelled: '已取消'
    };
    return map[status];
  };

  const getNextActionText = (status: CustomOrder['status']) => {
    const map: Record<CustomOrder['status'], string> = {
      pending: '确认订单',
      in_progress: '更新进度',
      completed: '标记交付',
      delivered: '已完成',
      cancelled: '已取消'
    };
    return map[status];
  };

  const handleOrderClick = (order: CustomOrder) => {
    console.log('[CustomOrder] 点击订单:', order.orderNo);
    Taro.showModal({
      title: `订单 ${order.orderNo}`,
      content: `客户：${order.customerName}\n\n产品：${order.productType}\n\n纹样：${order.patternName}\n\n尺寸：${order.size}\n\n颜色：${order.color}\n\n数量：${order.quantity}\n\n总价：¥${order.price}\n\n定金：¥${order.deposit}\n\n客户需求：${order.requirements}\n\n备注：${order.notes}`,
      showCancel: false,
      confirmText: '知道了'
    });
  };

  const handleAdvanceStatus = (order: CustomOrder) => {
    console.log('[CustomOrder] 推进订单状态:', order.orderNo, '当前:', order.status);
    
    const canAdvance = ['pending', 'in_progress', 'completed'].includes(order.status);
    if (!canAdvance) {
      Taro.showToast({ title: '该状态无需推进', icon: 'none' });
      return;
    }

    const nextStatusText = {
      pending: '开始生产',
      in_progress: '完成生产',
      completed: '确认交付'
    }[order.status as 'pending' | 'in_progress' | 'completed'];

    Taro.showModal({
      title: '确认操作',
      content: `确定将订单状态推进为「${nextStatusText}」吗？`,
      success: (res) => {
        if (res.confirm) {
          advanceOrderStatus(order.id);
          Taro.showToast({
            title: `状态已更新为${nextStatusText}`,
            icon: 'success'
          });
        }
      }
    });
  };

  const handleContactCustomer = (order: CustomOrder) => {
    console.log('[CustomOrder] 联系客户:', order.customerName);
    Taro.showModal({
      title: '联系客户',
      content: `客户：${order.customerName}\n\n电话：${order.customerPhone}`,
      confirmText: '复制电话',
      success: (res) => {
        if (res.confirm) {
          Taro.setClipboardData({
            data: order.customerPhone,
            success: () => Taro.showToast({ title: '电话已复制', icon: 'success' })
          });
        }
      }
    });
  };

  const handleAddOrder = () => {
    console.log('[CustomOrder] 跳转到新增订单页面');
    Taro.navigateTo({
      url: '/pages/addOrder/index'
    });
  };

  const statusCounts = useMemo(() => {
    return {
      all: orders.length,
      pending: orders.filter(o => o.status === 'pending').length,
      in_progress: orders.filter(o => o.status === 'in_progress').length,
      completed: orders.filter(o => o.status === 'completed').length,
      delivered: orders.filter(o => o.status === 'delivered').length,
      cancelled: orders.filter(o => o.status === 'cancelled').length
    };
  }, [orders]);

  const pendingAmount = orders
    .filter(o => o.status === 'pending')
    .reduce((sum, o) => sum + o.price * o.quantity, 0);

  const totalDeposit = orders
    .filter(o => ['pending', 'in_progress'].includes(o.status))
    .reduce((sum, o) => sum + o.deposit, 0);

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

      {totalDeposit > 0 && (
        <View className={styles.tipBar}>
          <Text className={styles.tipText}>💡 已收定金：¥{totalDeposit} · 点击订单按钮可推进状态</Text>
        </View>
      )}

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
                  {order.deposit > 0 && (
                    <Text className={styles.depositInfo}>已收定金：¥{order.deposit}</Text>
                  )}
                </View>
              </View>

              {(order.status === 'in_progress' || order.status === 'pending' || order.status === 'completed') && (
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
                  {['pending', 'in_progress', 'completed'].includes(order.status) && (
                    <Button
                      className={classnames(styles.actionBtn, styles.primary)}
                      onClick={(e) => { e.stopPropagation(); handleAdvanceStatus(order); }}
                    >
                      {getNextActionText(order.status)}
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
          <Text className={styles.emptyText}>暂无该状态的订单，点击右下角 + 新增</Text>
        </View>
      )}

      <Button className={styles.addButton} onClick={handleAddOrder}>
        <Text className={styles.addIcon}>+</Text>
      </Button>
    </View>
  );
};

export default CustomOrderPage;
