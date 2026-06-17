import React, { useState, useEffect } from 'react';
import { View, Text, Image, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useAppStore } from '@/store';
import { CarvingRecord } from '@/types';

const CarvingDetailPage: React.FC = () => {
  const router = useRouter();
  const carvingRecords = useAppStore((state) => state.carvingRecords);
  const [record, setRecord] = useState<CarvingRecord | null>(null);

  useEffect(() => {
    const id = router.params.id;
    if (id) {
      const found = carvingRecords.find(r => r.id === id);
      if (found) {
        setRecord(found);
        console.log('[CarvingDetail] 加载记录:', found.patternName);
      }
    } else if (carvingRecords.length > 0) {
      setRecord(carvingRecords[0]);
    }
  }, [router.params.id, carvingRecords]);

  const getQualityText = (quality: CarvingRecord['quality']) => {
    const map = { excellent: '优秀', good: '良好', normal: '一般' };
    return map[quality];
  };

  const handleAddRecord = () => {
    console.log('[CarvingDetail] 跳转到新增刻版记录');
    Taro.navigateTo({
      url: '/pages/addCraftRecord/index?type=carving'
    });
  };

  if (!record) {
    return (
      <View className={styles.container}>
        <View className={styles.emptyState}>
          <Text className={styles.emptyText}>暂无刻版记录</Text>
        </View>
      </View>
    );
  }

  return (
    <View className={styles.container}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>{record.patternName}</Text>
        <Text className={styles.pageSubtitle}>刻版记录详情</Text>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>基本信息</Text>
        <View className={styles.infoGrid}>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>版材</Text>
            <Text className={styles.infoValue}>{record.material}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>厚度</Text>
            <Text className={styles.infoValue}>{record.thickness}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>刻版工具</Text>
            <Text className={styles.infoValue}>{record.tool}</Text>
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
            <Text className={styles.infoLabel}>耗时</Text>
            <Text className={styles.infoValue}>{Math.floor(record.duration / 60)}小时{record.duration % 60}分钟</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>刻版师傅</Text>
            <Text className={styles.infoValue}>{record.artisan}</Text>
          </View>
        </View>
        <Image
          className={styles.recordImage}
          src={record.imageUrl}
          mode='aspectFill'
          onError={(e) => console.error('[CarvingDetail] 图片加载失败:', e.detail)}
        />
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>镂空技法</Text>
        <View className={styles.contentBox}>
          <Text className={styles.contentText}>{record.hollowTechnique}</Text>
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>注意事项</Text>
        <View className={styles.contentBox}>
          <Text className={styles.contentText}>{record.notes}</Text>
        </View>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>刻版流程</Text>
        <View className={styles.timeline}>
          <View className={styles.timelineItem}>
            <View className={styles.timelineDot} />
            <View className={styles.timelineContent}>
              <Text className={styles.timelineTime}>{record.startTime}</Text>
              <Text className={styles.timelineTitle}>准备工作</Text>
              <Text className={styles.timelineDesc}>
                准备{record.material}（{record.thickness}），检查工具：{record.tool}
              </Text>
            </View>
          </View>
          <View className={styles.timelineItem}>
            <View className={styles.timelineDot} />
            <View className={styles.timelineContent}>
              <Text className={styles.timelineTime}>刻版中</Text>
              <Text className={styles.timelineTitle}>花版雕刻</Text>
              <Text className={styles.timelineDesc}>{record.hollowTechnique}</Text>
            </View>
          </View>
          <View className={styles.timelineItem}>
            <View className={styles.timelineDot} />
            <View className={styles.timelineContent}>
              <Text className={styles.timelineTime}>{record.endTime}</Text>
              <Text className={styles.timelineTitle}>完成验收</Text>
              <Text className={styles.timelineDesc}>
                质量评定：{getQualityText(record.quality)}。{record.notes}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <Button className={styles.addButton} onClick={handleAddRecord}>
        <Text className={styles.addIcon}>+</Text>
      </Button>
    </View>
  );
};

export default CarvingDetailPage;
