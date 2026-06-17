import React, { useState, useEffect } from 'react';
import { View, Text, Image, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useAppStore } from '@/store';
import { PasteRecord } from '@/types';

const PasteDetailPage: React.FC = () => {
  const router = useRouter();
  const pasteRecords = useAppStore((state) => state.pasteRecords);
  const [record, setRecord] = useState<PasteRecord | null>(null);

  useEffect(() => {
    const id = router.params.id;
    if (id) {
      const found = pasteRecords.find(r => r.id === id);
      if (found) {
        setRecord(found);
        console.log('[PasteDetail] 加载记录:', found.patternName);
      }
    } else if (pasteRecords.length > 0) {
      setRecord(pasteRecords[0]);
    }
  }, [router.params.id, pasteRecords]);

  const getQualityText = (quality: PasteRecord['quality']) => {
    const map = { excellent: '优秀', good: '良好', normal: '一般' };
    return map[quality];
  };

  const handleAddRecord = () => {
    console.log('[PasteDetail] 跳转到新增刮浆记录');
    Taro.navigateTo({
      url: '/pages/addCraftRecord/index?type=paste'
    });
  };

  if (!record) {
    return (
      <View className={styles.container}>
        <View className={styles.emptyState}>
          <Text className={styles.emptyText}>暂无刮浆记录</Text>
        </View>
      </View>
    );
  }

  const totalIngredients = record.ingredients.lime + record.ingredients.soybean + record.ingredients.water;

  return (
    <View className={styles.container}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>{record.patternName}</Text>
        <Text className={styles.pageSubtitle}>刮浆防染记录详情</Text>
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>基本信息</Text>
        <View className={styles.infoGrid}>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>配方</Text>
            <Text className={styles.infoValue}>{record.formula}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>粘度</Text>
            <Text className={styles.infoValue}>{record.viscosity}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>浆层厚度</Text>
            <Text className={styles.infoValue}>{record.thickness}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>质量评级</Text>
            <Text className={classnames(styles.qualityBadge, styles[record.quality])}>
              {getQualityText(record.quality)}
            </Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>布料类型</Text>
            <Text className={styles.infoValue}>{record.clothType}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>布料尺寸</Text>
            <Text className={styles.infoValue}>{record.clothSize}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>刮浆工具</Text>
            <Text className={styles.infoValue}>{record.scrapeTool}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>刮浆师傅</Text>
            <Text className={styles.infoValue}>{record.artisan}</Text>
          </View>
        </View>
        <Image
          className={styles.recordImage}
          src={record.imageUrl}
          mode='aspectFill'
          onError={(e) => console.error('[PasteDetail] 图片加载失败:', e.detail)}
        />
      </View>

      <View className={styles.section}>
        <Text className={styles.sectionTitle}>防染浆配方</Text>
        <View className={styles.ingredientsBox}>
          <View className={styles.ingredientRow}>
            <Text className={styles.ingredientName}>石灰</Text>
            <View className={styles.ingredientBar}>
              <View
                className={styles.ingredientFill}
                style={{ width: `${(record.ingredients.lime / totalIngredients) * 100}%` }}
              />
            </View>
            <Text className={styles.ingredientValue}>{record.ingredients.lime}g</Text>
          </View>
          <View className={styles.ingredientRow}>
            <Text className={styles.ingredientName}>黄豆粉</Text>
            <View className={styles.ingredientBar}>
              <View
                className={styles.ingredientFill}
                style={{ width: `${(record.ingredients.soybean / totalIngredients) * 100}%` }}
              />
            </View>
            <Text className={styles.ingredientValue}>{record.ingredients.soybean}g</Text>
          </View>
          <View className={styles.ingredientRow}>
            <Text className={styles.ingredientName}>清水</Text>
            <View className={styles.ingredientBar}>
              <View
                className={styles.ingredientFill}
                style={{ width: `${(record.ingredients.water / totalIngredients) * 100}%` }}
              />
            </View>
            <Text className={styles.ingredientValue}>{record.ingredients.water}ml</Text>
          </View>
          {record.ingredients.other && (
            <View className={styles.ingredientRow}>
              <Text className={styles.ingredientName}>其他</Text>
              <Text className={styles.ingredientValue} style={{ flex: 1, textAlign: 'right' }}>
                {record.ingredients.other}
              </Text>
            </View>
          )}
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

export default PasteDetailPage;
