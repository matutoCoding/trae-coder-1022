import React, { useMemo } from 'react';
import { View, Text, Image, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useAppStore } from '@/store';
import { CraftType, CarvingRecord, PasteRecord, DyeRecord, DryRecord } from '@/types';

const CraftRecordPage: React.FC = () => {
  const carvingRecords = useAppStore((state) => state.carvingRecords);
  const pasteRecords = useAppStore((state) => state.pasteRecords);
  const dyeRecords = useAppStore((state) => state.dyeRecords);
  const dryRecords = useAppStore((state) => state.dryRecords);

  useDidShow(() => {
    console.log('[CraftRecord] 页面显示');
  });

  const craftIcons: Record<CraftType, string> = {
    carving: '🪚',
    paste: '🥣',
    dye: '🌀',
    dry: '☀️'
  };

  const craftNames: Record<CraftType, string> = {
    carving: '刻版',
    paste: '刮浆',
    dye: '染制',
    dry: '晾晒'
  };



  const craftSummary = useMemo(() => ([
    { type: 'carving' as CraftType, name: '刻版', count: carvingRecords.length, todayCount: 1, description: '设计纹样，刻板镂空' },
    { type: 'paste' as CraftType, name: '刮浆', count: pasteRecords.length, todayCount: 2, description: '调配浆料，刮印防染' },
    { type: 'dye' as CraftType, name: '染制', count: dyeRecords.length, todayCount: 1, description: '靛蓝浸染，反复氧化' },
    { type: 'dry' as CraftType, name: '晾晒', count: dryRecords.length, todayCount: 3, description: '晾晒刮灰，水洗定型' }
  ]), [carvingRecords.length, pasteRecords.length, dyeRecords.length, dryRecords.length]);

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

  const handleAddCraftRecord = () => {
    console.log('[CraftRecord] 跳转到新增工艺记录');
    Taro.showActionSheet({
      itemList: ['新增刻版记录', '新增刮浆记录', '新增染制记录', '新增晾晒记录'],
      success: (res) => {
        const types: CraftType[] = ['carving', 'paste', 'dye', 'dry'];
        Taro.navigateTo({
          url: `/pages/addCraftRecord/index?type=${types[res.tapIndex]}`
        });
      }
    });
  };

  const handleExperienceClick = () => {
    console.log('[CraftRecord] 点击工艺体验');
    Taro.navigateTo({ url: '/pages/experience/index' });
  };

  const recentRecords = useMemo(() => [
    ...carvingRecords.slice(0, 1).map(r => ({ ...r, type: 'carving' as CraftType, craftName: craftNames.carving })),
    ...pasteRecords.slice(0, 1).map(r => ({ ...r, type: 'paste' as CraftType, craftName: craftNames.paste })),
    ...dyeRecords.slice(0, 1).map(r => ({ ...r, type: 'dye' as CraftType, craftName: craftNames.dye })),
    ...dryRecords.slice(0, 1).map(r => ({ ...r, type: 'dry' as CraftType, craftName: craftNames.dry }))
  ], [carvingRecords, pasteRecords, dyeRecords, dryRecords]);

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
            <Text className={styles.emptyText}>暂无工艺记录，点击右下角 + 新增</Text>
          </View>
        )}
      </View>

      <Button className={styles.addButton} onClick={handleAddCraftRecord}>
        <Text className={styles.addIcon}>+</Text>
      </Button>
    </View>
  );
};

export default CraftRecordPage;
