import React from 'react';
import { View, Text, Image, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { craftSummary, carvingRecords, pasteRecords, dyeRecords, dryRecords } from '@/data/craftRecords';
import { CraftType, CarvingRecord, PasteRecord, DyeRecord, DryRecord } from '@/types';

const CraftRecordPage: React.FC = () => {
  const craftIcons: Record<CraftType, string> = {
    carving: '🪚',
    paste: '🥣',
    dye: '🌀',
    dry: '☀️'
  };

  const getQualityText = (quality: string) => {
    const map: Record<string, string> = { excellent: '优秀', good: '良好', normal: '一般' };
    return map[quality] || quality;
  };

  const handleCraftClick = (type: CraftType) => {
    console.log('[CraftRecord] 点击工艺类型:', type);
    const pageMap: Record<CraftType, string> = {
      carving: '/pages/carvingDetail/index',
      paste: '/pages/pasteDetail/index',
      dye: '/pages/dyeDetail/index',
      dry: '/pages/dryDetail/index'
    };
    Taro.navigateTo({ url: pageMap[type] });
  };

  const handleRecordClick = (type: CraftType, id: string) => {
    console.log('[CraftRecord] 点击记录:', type, id);
    const pageMap: Record<CraftType, string> = {
      carving: '/pages/carvingDetail/index',
      paste: '/pages/pasteDetail/index',
      dye: '/pages/dyeDetail/index',
      dry: '/pages/dryDetail/index'
    };
    Taro.navigateTo({ url: `${pageMap[type]}?id=${id}` });
  };

  const handleExperienceClick = () => {
    console.log('[CraftRecord] 点击工艺体验');
    Taro.navigateTo({ url: '/pages/experience/index' });
  };

  const recentRecords = [
    ...carvingRecords.slice(0, 1).map(r => ({ ...r, type: 'carving' as CraftType, craftName: '刻版' })),
    ...pasteRecords.slice(0, 1).map(r => ({ ...r, type: 'paste' as CraftType, craftName: '刮浆' })),
    ...dyeRecords.slice(0, 1).map(r => ({ ...r, type: 'dye' as CraftType, craftName: '染制' })),
    ...dryRecords.slice(0, 1).map(r => ({ ...r, type: 'dry' as CraftType, craftName: '晾晒' }))
  ];

  const getRecordImage = (record: CarvingRecord | PasteRecord | DyeRecord | DryRecord) => {
    return record.imageUrl;
  };

  const getRecordTitle = (record: CarvingRecord | PasteRecord | DyeRecord | DryRecord) => {
    return `${(record as any).craftName} · ${record.patternName}`;
  };

  const getRecordTags = (record: CarvingRecord | PasteRecord | DyeRecord | DryRecord): string[] => {
    const tags: string[] = [];
    if ('material' in record) tags.push((record as CarvingRecord).material);
    if ('formula' in record) tags.push((record as PasteRecord).formula);
    if ('indigoFormula' in record) tags.push((record as DyeRecord).indigoFormula);
    if ('weather' in record) tags.push((record as DryRecord).weather);
    return tags;
  };

  const getRecordTime = (record: CarvingRecord | PasteRecord | DyeRecord | DryRecord) => {
    return record.startTime.split(' ')[0];
  };

  return (
    <View className={styles.container}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>工艺记录</Text>
        <Text className={styles.pageSubtitle}>记录蓝印花布四道传统工艺流程</Text>
      </View>

      <View className={styles.statsGrid}>
        {craftSummary.map(craft => (
          <View
            key={craft.type}
            className={classnames(styles.statCard, styles[craft.type])}
            onClick={() => handleCraftClick(craft.type)}
          >
            <Text className={styles.statIcon}>{craftIcons[craft.type]}</Text>
            <View className={styles.statContent}>
              <View className={styles.statInfo}>
                <Text className={styles.statName}>{craft.name}</Text>
                <Text className={styles.statCount}>{craft.count}</Text>
                <Text className={styles.statToday}>
                  今日 <Text className={styles.statTodayNum}>{craft.todayCount}</Text> 条
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <View className={styles.experienceCard} onClick={handleExperienceClick}>
        <View className={styles.experienceContent}>
          <Text className={styles.experienceTitle}>非遗工艺体验课</Text>
          <Text className={styles.experienceDesc}>亲身体验蓝印花布传统工艺，感受千年非遗魅力</Text>
          <Button className={styles.experienceButton} onClick={handleExperienceClick}>
            立即预约 →
          </Button>
        </View>
        <Text className={styles.experienceIcon}>🎨</Text>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>最近记录</Text>
          <Text className={styles.viewAll}>查看全部</Text>
        </View>

        {recentRecords.length > 0 ? (
          <View className={styles.recordList}>
            {recentRecords.map(record => (
              <View
                key={`${record.type}-${record.id}`}
                className={styles.recordCard}
                onClick={() => handleRecordClick(record.type, record.id)}
              >
                <Image
                  className={styles.recordImage}
                  src={getRecordImage(record)}
                  mode='aspectFill'
                  onError={(e) => console.error('[CraftRecord] 图片加载失败:', e.detail)}
                />
                <View className={styles.recordInfo}>
                  <Text className={styles.recordTitle}>{getRecordTitle(record)}</Text>
                  <View className={styles.recordMeta}>
                    {getRecordTags(record).map((tag, index) => (
                      <Text key={index} className={styles.recordTag}>{tag}</Text>
                    ))}
                  </View>
                  <View className={styles.recordBottom}>
                    <Text className={styles.recordTime}>{getRecordTime(record)} · {record.artisan}</Text>
                    <Text className={classnames(styles.qualityBadge, styles[record.quality])}>
                      {getQualityText(record.quality)}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View className={styles.emptyState}>
            <Text className={styles.emptyText}>暂无工艺记录</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default CraftRecordPage;
