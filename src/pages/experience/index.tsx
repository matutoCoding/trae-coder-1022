import React from 'react';
import { View, Text, Image, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { experienceCourses } from '@/data/products';
import { ExperienceCourse } from '@/types';

const craftSteps = [
  { icon: '🪚', name: '刻版' },
  { icon: '🥣', name: '刮浆' },
  { icon: '🌀', name: '染制' },
  { icon: '☀️', name: '晾晒' }
];

const ExperiencePage: React.FC = () => {
  const handleBookCourse = (course: ExperienceCourse) => {
    console.log('[Experience] 预约课程:', course.title);
    if (course.bookedCount >= course.maxPeople) {
      Taro.showToast({
        title: '该课程已满员',
        icon: 'none'
      });
      return;
    }
    Taro.showModal({
      title: '预约确认',
      content: `确认预约「${course.title}」课程吗？\n\n时间：${course.date} ${course.time}\n地点：${course.location}\n讲师：${course.instructor}`,
      confirmText: '确认预约',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({
            title: '预约成功！',
            icon: 'success'
          });
        }
      }
    });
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

      {experienceCourses.length > 0 ? (
        <View className={styles.courseList}>
          {experienceCourses.map(course => (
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
                    <Text>{course.bookedCount}/{course.maxPeople}人</Text>
                  </View>
                  <View className={styles.progressBar}>
                    <View
                      className={styles.progressFill}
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
                    className={styles.bookButton}
                    onClick={(e) => { e.stopPropagation(); handleBookCourse(course); }}
                  >
                    {course.bookedCount >= course.maxPeople ? '已满员' : '立即预约'}
                  </Button>
                </View>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>🎨</Text>
          <Text className={styles.emptyText}>暂无体验课程</Text>
        </View>
      )}
    </View>
  );
};

export default ExperiencePage;
