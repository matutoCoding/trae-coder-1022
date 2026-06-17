import React, { useState, useEffect } from 'react';
import { View, Text, Image, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useAppStore } from '@/store';
import { DyeRecord } from '@/types';

const colorMap: Record<string, string> = {
  '浅蓝': '#E3F2FD',
  '淡蓝': '#BBDEFB',
  '天蓝': '#90CAF9',
  '湖蓝': '#64B5F6',
  '宝蓝': '#42A5F5',
  '靛蓝': '#1E88E5',
  '深蓝': '#1565C0',
  '藏青': '#0D47A1'
};

const DyeDetailPage: React.FC = () => {
  const router = useRouter();
  const dyeRecords = useAppStore((state) => state.dyeRecords);
  const [record, setRecord] = useState<DyeRecord | null>(null);

  useEffect(() => {
    const id = router.params.id;
    if (id) {
      const found = dyeRecords.find(r => r.id === id);
      if (found) {
        setRecord(found);
        console.log('[DyeDetail] 加载记录:', found.patternName);
      }
    } else if (dyeRecords.length > 0) {
      setRecord(dyeRecords[0]);
    }
  }, [router.params.id, dyeRecords]);

  const getQualityText = (quality: DyeRecord['quality']) => {
    const map = { excellent: '优秀', good: '良好', normal: '一般' };
    return map[quality];
  };

  const handleAddRecord = () => {
    console.log('[DyeDetail] 跳转到新增染制记录');
    Taro.navigateTo({
      url: '/pages/addCraftRecord/index?type=dye'
    });
  };

  if (!record) {
    return (
      <View className={styles.container}>
        <View className={styles.emptyState}>
          <Text className={styles.emptyText}>暂无染制记录</Text>
        </View>
      </View>
    );
  }

  return (
    <View className={styles.container}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>{record.patternName}</Text>
        <Text className={styles.pageSubtitle}>靛蓝染制记录详情</Text>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>染缸状态</Text>
        <View className={styles.vatStatus}>
          <View className={styles.vatItem}>
            <Text className={styles.vatLabel}>温度</Text>
            <Text className={styles.vatValue}>
              {record.temperature}
              <Text className={styles.vatUnit}>°C</Text>
            </Text>
          </View>
          <View className={styles.vatItem}>
            <Text className={styles.vatLabel}>pH值</Text>
            <Text className={styles.vatValue}>
              {record.phValue}
              <Text className={styles.vatUnit}></Text>
            </Text>
          </View>
          <View className={styles.vatItem}>
            <Text className={styles.vatLabel}>靛蓝含量</Text>
            <Text className={styles.vatValue}>
              {record.indigoContent}
              <Text className={styles.vatUnit}>%</Text>
            </Text>
          </View>
        </View>
        <View className={styles.infoGrid}>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>配方</Text>
            <Text className={styles.infoValue}>{record.indigoFormula}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>浸染次数</Text>
            <Text className={styles.infoValue}>{record.dipCount}次</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>最终颜色</Text>
            <Text className={styles.infoValue}>{record.colorResult}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>质量评级</Text>
            <Text className={classnames(styles.qualityBadge, styles[record.quality])}>
              {getQualityText(record.quality)}
            </Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>开始时间</Text>
            <Text className={styles.infoValue}>{record.startTime}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>结束时间</Text>
            <Text className={styles.infoValue}>{record.endTime}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>染制师傅</Text>
            <Text className={styles.infoValue}>{record.artisan}</Text>
          </View>
        </View>
        <Image
          className={styles.recordImage}
          src={record.imageUrl}
          mode='aspectFill'
          onError={(e) => console.error('[DyeDetail] 图片加载失败:', e.detail)}
        />
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>浸染氧化记录</Text>
        <View className={styles.dipList}>
          {record.dipRecords.map((dip, index) => (
            <View key={index} className={styles.dipItem}>
              <View className={styles.dipOrder}>{dip.order}</View>
              <View className={styles.dipInfo}>
                <View className={styles.dipRow}>
                  <Text className={styles.dipLabel}>浸染时间</Text>
                  <Text className={styles.dipValue}>{dip.duration}分钟</Text>
                </View>
                <View className={styles.dipRow}>
                  <Text className={styles.dipLabel}>氧化时间</Text>
                  <Text className={styles.dipValue}>{dip.oxidationTime}分钟</Text>
                </View>
                <View className={styles.dipRow}>
                  <Text className={styles.dipLabel}>颜色深度</Text>
                  <Text className={styles.dipValue}>{dip.colorDepth}</Text>
                </View>
              </View>
              <View
                className={styles.dipColor}
                style={{ backgroundColor: colorMap[dip.colorDepth] || colorMap['靛蓝'] }}
              />
            </View>
          ))}
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>染缸养护</Text>
        <View className={styles.contentBox}>
          <Text className={styles.contentText}>{record.vatMaintenance}</Text>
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

export default DyeDetailPage;
