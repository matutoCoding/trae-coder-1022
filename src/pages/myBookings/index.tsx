import React, { useState } from 'react';
import { View, Text, Input, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useAppStore, BookingRecord } from '@/store';

const MyBookingsPage: React.FC = () => {
  const bookings = useAppStore((state) => state.bookings);
  const [searchPhone, setSearchPhone] = useState('');
  const [filteredBookings, setFilteredBookings] = useState<BookingRecord[]>(bookings);

  const handleSearch = () => {
    if (!searchPhone.trim()) {
      setFilteredBookings(bookings);
      return;
    }
    const found = bookings.filter((b) => b.customerPhone.includes(searchPhone.trim()));
    setFilteredBookings(found);
    if (found.length === 0) {
      Taro.showToast({ title: '未找到相关预约', icon: 'none' });
    }
  };

  const formatTime = (isoTime: string) => {
    try {
      const date = new Date(isoTime);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    } catch {
      return isoTime;
    }
  };

  const handleBack = () => {
    Taro.navigateBack();
  };

  return (
    <View className={styles.container}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>我的预约</Text>
        <Text className={styles.pageSubtitle}>查询您的工艺体验课程预约记录</Text>
      </View>

      <View className={styles.searchSection}>
        <View className={styles.searchBar}>
          <Text className={styles.searchIcon}>🔍</Text>
          <Input
            className={styles.searchInput}
            placeholder='输入手机号查询预约'
            type='number'
            maxlength={11}
            value={searchPhone}
            onInput={(e) => setSearchPhone(e.detail.value)}
            onConfirm={handleSearch}
          />
          <Button className={styles.searchButton} onClick={handleSearch}>
            查询
          </Button>
        </View>
        <Text style={{ fontSize: '22rpx', color: '#718096' }}>
          💡 共 {bookings.length} 条预约记录，输入手机号可筛选您的预约
        </Text>
      </View>

      {filteredBookings.length > 0 ? (
        <View className={styles.bookingList}>
          {filteredBookings.map((booking) => (
            <View key={booking.id} className={styles.bookingCard}>
              <View className={styles.bookingHeader}>
                <Text className={styles.bookingTitle}>{booking.courseTitle}</Text>
                <Text className={styles.bookingStatus}>预约成功</Text>
              </View>
              <View className={styles.bookingBody}>
                <View className={styles.bookingInfo}>
                  <View className={styles.bookingRow}>
                    <Text className={styles.bookingIcon}>👤</Text>
                    <Text>{booking.customerName}</Text>
                  </View>
                  <View className={styles.bookingRow}>
                    <Text className={styles.bookingIcon}>📱</Text>
                    <Text>{booking.customerPhone}</Text>
                  </View>
                  <View className={styles.bookingRow}>
                    <Text className={styles.bookingIcon}>👥</Text>
                    <Text>预约 {booking.people} 人</Text>
                  </View>
                </View>
                <Text className={styles.bookingTime}>
                  预约时间：{formatTime(booking.bookTime)}
                </Text>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>📋</Text>
          <Text className={styles.emptyText}>
            {searchPhone ? '该手机号暂无预约记录' : '暂无预约记录'}
          </Text>
          <Button className={styles.backButton} onClick={handleBack}>
            返回去预约
          </Button>
        </View>
      )}
    </View>
  );
};

export default MyBookingsPage;
