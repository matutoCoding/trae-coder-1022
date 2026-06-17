import React, { useState } from 'react';
import { View, Text, Image, Button, Input } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useAppStore } from '@/store';
import { ExperienceCourse } from '@/types';

const craftSteps = [
  { icon: '🪚', name: '刻版' },
  { icon: '🥣', name: '刮浆' },
  { icon: '🌀', name: '染制' },
  { icon: '☀️', name: '晾晒' }
];

const ExperiencePage: React.FC = () => {
  const courses = useAppStore((state) => state.courses);
  const bookCourse = useAppStore((state) => state.bookCourse);
  const bookings = useAppStore((state) => state.bookings);

  const [showBookModal, setShowBookModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<ExperienceCourse | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [people, setPeople] = useState('1');

  useDidShow(() => {
    console.log('[Experience] 页面显示，课程数:', courses.length, ' 预约记录数:', bookings.length);
  });

  const handleBookCourse = (course: ExperienceCourse) => {
    console.log('[Experience] 开始预约课程:', course.title);
    if (course.bookedCount >= course.maxPeople) {
      Taro.showToast({ title: '该课程已满员', icon: 'none' });
      return;
    }
    setSelectedCourse(course);
    setCustomerName('');
    setCustomerPhone('');
    setPeople('1');
    setShowBookModal(true);
  };

  const handleSubmitBooking = () => {
    if (!customerName.trim()) {
      Taro.showToast({ title: '请输入姓名', icon: 'none' });
      return;
    }
    if (!customerPhone.trim() || !/^1\d{10}$/.test(customerPhone)) {
      Taro.showToast({ title: '请输入正确手机号', icon: 'none' });
      return;
    }
    const peopleNum = Number(people);
    if (!peopleNum || peopleNum <= 0) {
      Taro.showToast({ title: '请输入正确人数', icon: 'none' });
      return;
    }
    if (!selectedCourse) return;

    const result = bookCourse(selectedCourse.id, customerName.trim(), customerPhone.trim(), peopleNum);
    
    if (result.success) {
      Taro.showToast({ title: result.message, icon: 'success', duration: 1500 });
      setShowBookModal(false);
    } else {
      Taro.showToast({ title: result.message, icon: 'none' });
    }
  };

  const handleViewMyBookings = () => {
    Taro.navigateTo({ url: '/pages/myBookings/index' });
  };

  const handleCourseClick = (course: ExperienceCourse) => {
    console.log('[Experience] 查看课程详情:', course.title);
    Taro.showModal({
      title: course.title,
      content: `${course.description}\n\n课程内容：\n${course.content.map((item, i) => `${i + 1}. ${item}`).join('\n')}\n\n时间：${course.date} ${course.time}\n时长：${course.duration}\n地点：${course.location}\n讲师：${course.instructor}`,
      showCancel: false,
      confirmText: '知道了'
    });
  };

  return (
    <View className={styles.container}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>非遗工艺体验</Text>
        <Text className={styles.pageSubtitle}>亲身体验蓝印花布传统技艺 · 感受千年文化魅力</Text>
        <View className={styles.myBookingsBtn} onClick={handleViewMyBookings}>
          <Text className={styles.myBookingsText}>📋 我的预约 ({bookings.length})</Text>
        </View>
      </View>

      <View className={styles.introSection}>
        <Text className={styles.introTitle}>蓝印花布工艺</Text>
        <Text className={styles.introText}>
          蓝印花布是中国传统手工印染工艺品，始于秦汉，兴于唐宋，盛于明清。
          其工艺以靛蓝为染料，通过刻版、刮浆、浸染、晾晒四道主要工序，
          在棉布上印出各种精美的纹样图案。2006年，蓝印花布印染技艺被列入
          国家级非物质文化遗产名录。
        </Text>
        <View className={styles.craftSteps}>
          {craftSteps.map((step, index) => (
            <View key={index} className={styles.stepItem}>
              <View className={styles.stepIcon}>{step.icon}</View>
              <Text className={styles.stepName}>{step.name}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text className={styles.sectionTitle}>体验课程</Text>

      {courses.length > 0 ? (
        <View className={styles.courseList}>
          {courses.map(course => {
            const isFull = course.bookedCount >= course.maxPeople;
            return (
              <View
                key={course.id}
                className={styles.courseCard}
                onClick={() => handleCourseClick(course)}
              >
                <Image
                  className={styles.courseImage}
                  src={course.imageUrl}
                  mode='aspectFill'
                  onError={(e) => console.error('[Experience] 图片加载失败:', e.detail)}
                />
                <View className={styles.courseContent}>
                  <View className={styles.courseHeader}>
                    <Text className={styles.courseTitle}>{course.title}</Text>
                    <Text className={styles.courseType}>{course.type}</Text>
                  </View>
                  <Text className={styles.courseDesc}>{course.description}</Text>
                  <View className={styles.courseMeta}>
                    <View className={styles.metaItem}>
                      <Text className={styles.metaIcon}>📅</Text>
                      <Text>{course.date}</Text>
                    </View>
                    <View className={styles.metaItem}>
                      <Text className={styles.metaIcon}>⏰</Text>
                      <Text>{course.time}</Text>
                    </View>
                    <View className={styles.metaItem}>
                      <Text className={styles.metaIcon}>⏱️</Text>
                      <Text>{course.duration}</Text>
                    </View>
                    <View className={styles.metaItem}>
                      <Text className={styles.metaIcon}>👨‍🏫</Text>
                      <Text>{course.instructor}</Text>
                    </View>
                  </View>
                  <View className={styles.progressSection}>
                    <View className={styles.progressLabel}>
                      <Text>报名进度</Text>
                      <Text className={isFull ? styles.fullText : ''}>
                        {course.bookedCount}/{course.maxPeople}人
                        {isFull && '（已满）'}
                      </Text>
                    </View>
                    <View className={styles.progressBar}>
                      <View
                        className={classnames(styles.progressFill, isFull && styles.full)}
                        style={{ width: `${(course.bookedCount / course.maxPeople) * 100}%` }}
                      />
                    </View>
                  </View>
                  <View className={styles.courseFooter}>
                    <Text className={styles.coursePrice}>
                      <Text className={styles.priceUnit}>¥</Text>{course.price}
                      <Text className={styles.priceUnit}>/人</Text>
                    </Text>
                    <Button
                      className={classnames(styles.bookButton, isFull && styles.full)}
                      onClick={(e) => { e.stopPropagation(); handleBookCourse(course); }}
                    >
                      {isFull ? '已满员' : '立即预约'}
                    </Button>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      ) : (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>🎨</Text>
          <Text className={styles.emptyText}>暂无体验课程</Text>
        </View>
      )}

      {showBookModal && selectedCourse && (
        <View className={styles.modalOverlay} onClick={() => setShowBookModal(false)}>
          <View className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <View className={styles.modalHeader}>
              <Text className={styles.modalTitle}>预约「{selectedCourse.title}」</Text>
              <Text className={styles.modalClose} onClick={() => setShowBookModal(false)}>✕</Text>
            </View>
            <View className={styles.modalBody}>
              <View className={styles.formItem}>
                <Text className={styles.formLabel}>
                  <Text className={styles.formLabelRequired}>*</Text>姓名
                </Text>
                <Input
                  className={styles.formInput}
                  placeholder='请输入姓名'
                  value={customerName}
                  onInput={(e) => setCustomerName(e.detail.value)}
                />
              </View>
              <View className={styles.formItem}>
                <Text className={styles.formLabel}>
                  <Text className={styles.formLabelRequired}>*</Text>手机号
                </Text>
                <Input
                  className={styles.formInput}
                  type='number'
                  maxlength={11}
                  placeholder='请输入手机号'
                  value={customerPhone}
                  onInput={(e) => setCustomerPhone(e.detail.value)}
                />
              </View>
              <View className={styles.formItem}>
                <Text className={styles.formLabel}>
                  <Text className={styles.formLabelRequired}>*</Text>预约人数
                </Text>
                <Input
                  className={styles.formInput}
                  type='number'
                  placeholder='请输入人数'
                  value={people}
                  onInput={(e) => setPeople(e.detail.value)}
                />
              </View>
              <View className={styles.courseInfo}>
                <Text className={styles.infoLabel}>课程信息</Text>
                <Text className={styles.infoText}>时间：{selectedCourse.date} {selectedCourse.time}</Text>
                <Text className={styles.infoText}>地点：{selectedCourse.location}</Text>
                <Text className={styles.infoText}>名额：剩余{selectedCourse.maxPeople - selectedCourse.bookedCount}个</Text>
                <Text className={styles.infoText}>费用：¥{selectedCourse.price} × {people} = ¥{selectedCourse.price * (Number(people) || 0)}</Text>
              </View>
            </View>
            <View className={styles.modalFooter}>
              <Button className={styles.modalCancel} onClick={() => setShowBookModal(false)}>
                取消
              </Button>
              <Button className={styles.modalConfirm} onClick={handleSubmitBooking}>
                确认预约
              </Button>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default ExperiencePage;
