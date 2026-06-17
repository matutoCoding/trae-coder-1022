import React, { useState, useEffect } from 'react';
import { View, Text, Image, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useAppStore } from '@/store';
import { DryRecord } from '@/types';

const weatherIconMap: Record<string, string> = {
  '晴天': '☀️',
  '多云': '⛅',
  '阴天': '☁️',
  '小雨': '🌧️'
};

const DryDetailPage: React.FC = () => {
  const router = useRouter();
  const dryRecords = useAppStore((state) => state.dryRecords);
  const [record, setRecord] = useState<DryRecord | null>(null);

  useEffect(() => {
    const id = router.params.id;
    if (id) {
      const found = dryRecords.find(r => r.id === id);
      if (found) {
        setRecord(found);
        console.log('[DryDetail] 加载记录:', found.patternName);
      }
    } else if (dryRecords.length > 0) {
      setRecord(dryRecords[0]);
    }
  }, [router.params.id, dryRecords]);

  const getQualityText = (quality: DryRecord['quality']) => {
    const map = { excellent: '优秀', good: '良好', normal: '一般' };
    return map[quality];
  };

  const handleAddRecord = () => {
    console.log('[DryDetail] 跳转到新增晾晒记录');
    Taro.navigateTo({
      url: '/pages/addCraftRecord/index?type=dry'
    });
  };

  if (!record) {
    return (
      <View className={styles.container}>
        <View className={styles.emptyState}>
          <Text className={styles.emptyText}>暂无晾晒记录</Text>
        </View>
      </View>
    );
  }

  return (
    <View className={styles.container}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>{record.patternName}</Text>
        <Text className={styles.pageSubtitle}>晾晒刮灰记录详情</Text>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>天气状况</Text>
        <View className={styles.weatherStatus}>
          <View className={styles.weatherItem}>
            <Text className={styles.weatherIcon}>{weatherIconMap[record.weather] || '☀️'}</Text>
            <Text className={styles.weatherLabel}>天气</Text>
            <Text className={styles.weatherValue}>{record.weather}</Text>
          </View>
          <View className={styles.weatherItem}>
            <Text className={styles.weatherIcon}>🌡️</Text>
            <Text className={styles.weatherLabel}>温度</Text>
            <Text className={styles.weatherValue}>{record.temperature}°C</Text>
          </View>
          <View className={styles.weatherItem}>
            <Text className={styles.weatherIcon}>💧</Text>
            <Text className={styles.weatherLabel}>湿度</Text>
            <Text className={styles.weatherValue}>{record.humidity}%</Text>
          </View>
        </View>
        <View className={styles.infoGrid}>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>开始时间</Text>
            <Text className={styles.infoValue}>{record.startTime}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>结束时间</Text>
            <Text className={styles.infoValue}>{record.endTime}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>晾晒时长</Text>
            <Text className={styles.infoValue}>
              {Math.floor(record.duration / 60)}小时{record.duration % 60}分钟
            </Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>质量评级</Text>
            <Text className={classnames(styles.qualityBadge, styles[record.quality])}>
              {getQualityText(record.quality)}
            </Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>刮灰工具</Text>
            <Text className={styles.infoValue}>{record.ashScrapeTool}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>刮灰次数</Text>
            <Text className={styles.infoValue}>{record.ashScrapeCount}次</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>水洗方式</Text>
            <Text className={styles.infoValue}>{record.washingMethod}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>柔软处理</Text>
            <Text className={styles.infoValue}>{record.softening}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>晾晒师傅</Text>
            <Text className={styles.infoValue}>{record.artisan}</Text>
          </View>
        </View>
        <Image
          className={styles.recordImage}
          src={record.imageUrl}
          mode='aspectFill'
          onError={(e) => console.error('[DryDetail] 图片加载失败:', e.detail)}
        />
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>工艺流程</Text>
        <View className={styles.processSteps}>
          <View className={styles.stepItem}>
            <View className={styles.stepNumber}>1</View>
            <View className={styles.stepContent}>
              <Text className={styles.stepTitle}>晾晒</Text>
              <Text className={styles.stepDesc}>
                {record.weather}，温度{record.temperature}°C，湿度{record.humidity}%，晾晒{Math.floor(record.duration / 60)}小时{record.duration % 60}分钟，期间适时翻面确保均匀干燥。
              </Text>
            </View>
          </View>
          <View className={styles.stepItem}>
            <View className={styles.stepNumber}>2</View>
            <View className={styles.stepContent}>
              <Text className={styles.stepTitle}>刮灰</Text>
              <Text className={styles.stepDesc}>
                使用{record.ashScrapeTool}刮灰{record.ashScrapeCount}次，彻底清除表面防染浆，确保图案清晰。
              </Text>
            </View>
          </View>
          <View className={styles.stepItem}>
            <View className={styles.stepNumber}>3</View>
            <View className={styles.stepContent}>
              <Text className={styles.stepTitle}>水洗</Text>
              <Text className={styles.stepDesc}>
                {record.washingMethod}，彻底清除残留的灰浆和浮色。
              </Text>
            </View>
          </View>
          <View className={styles.stepItem}>
            <View className={styles.stepNumber}>4</View>
            <View className={styles.stepContent}>
              <Text className={styles.stepTitle}>柔软处理</Text>
              <Text className={styles.stepDesc}>
                {record.softening}，使布料手感柔软舒适。
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>注意事项</Text>
        <View className={styles.contentBox}>
          <Text className={styles.contentText}>{record.notes}</Text>
        </View>
      </View>

      <Button className={styles.addButton} onClick={handleAddRecord}>
        <Text className={styles.addIcon}>+</Text>
      </Button>
    </View>
  );
};

export default DryDetailPage;
