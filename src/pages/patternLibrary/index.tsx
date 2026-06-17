import React, { useState, useMemo } from 'react';
import { View, Text, Image, Input, ScrollView, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { patternCategories } from '@/data/patterns';
import { useAppStore } from '@/store';
import { Pattern } from '@/types';

const PatternLibraryPage: React.FC = () => {
  const patterns = useAppStore((state) => state.patterns);
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  useDidShow(() => {
    console.log('[PatternLibrary] 页面显示，当前花版数量:', patterns.length);
  });

  const filteredPatterns = useMemo(() => {
    return patterns.filter(pattern => {
      const matchCategory = activeCategory === 'all' || pattern.category === activeCategory;
      const matchSearch = !searchText || 
        pattern.name.includes(searchText) || 
        pattern.meaning.includes(searchText) ||
        pattern.tags.some(tag => tag.includes(searchText));
      return matchCategory && matchSearch;
    });
  }, [patterns, activeCategory, searchText]);

  const getDifficultyText = (difficulty: Pattern['difficulty']) => {
    const map = { easy: '简单', medium: '中等', hard: '复杂' };
    return map[difficulty];
  };

  const handlePatternClick = (pattern: Pattern) => {
    console.log('[PatternLibrary] 点击纹样:', pattern.name);
    Taro.showModal({
      title: pattern.name,
      content: `纹样寓意：${pattern.meaning}\n\n${pattern.description}`,
      showCancel: false,
      confirmText: '知道了'
    });
  };

  const handleAddPattern = () => {
    console.log('[PatternLibrary] 跳转到新增花版页面');
    Taro.navigateTo({
      url: '/pages/addPattern/index'
    });
  };

  const totalUsage = patterns.reduce((sum, p) => sum + p.usageCount, 0);

  return (
    <View className={styles.container}>
      <View className={styles.header}>
        <Text className={styles.title}>蓝印花布纹样库</Text>
        <Text className={styles.subtitle}>传承千年非遗技艺 · 记录传统纹样之美</Text>
        <View className={styles.statsBar}>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{patterns.length}</Text>
            <Text className={styles.statLabel}>纹样总数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{patternCategories.length - 1}</Text>
            <Text className={styles.statLabel}>纹样分类</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{totalUsage}</Text>
            <Text className={styles.statLabel}>使用次数</Text>
          </View>
        </View>
      </View>

      <View className={styles.searchBar}>
        <Text className={styles.searchIcon}>🔍</Text>
        <Input
          className={styles.searchInput}
          placeholder='搜索纹样名称、寓意、标签'
          value={searchText}
          onInput={(e) => setSearchText(e.detail.value)}
          confirmType='search'
        />
      </View>

      <View className={styles.categoryTabs}>
        <ScrollView className={styles.categoryScroll} scrollX showScrollbar={false}>
          {patternCategories.map(category => (
            <View
              key={category.id}
              className={classnames(styles.categoryItem, activeCategory === category.id && styles.active)}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name} ({category.id === 'all' ? patterns.length : patterns.filter(p => p.category === category.id).length})
            </View>
          ))}
        </ScrollView>
      </View>

      {filteredPatterns.length > 0 ? (
        <View className={styles.patternGrid}>
          {filteredPatterns.map(pattern => (
            <View
              key={pattern.id}
              className={styles.patternCard}
              onClick={() => handlePatternClick(pattern)}
            >
              <Image
                className={styles.patternImage}
                src={pattern.imageUrl}
                mode='aspectFill'
                onError={(e) => console.error('[PatternLibrary] 图片加载失败:', e.detail)}
              />
              <View className={styles.patternInfo}>
                <Text className={styles.patternName}>{pattern.name}</Text>
                <Text className={styles.patternMeaning}>{pattern.meaning}</Text>
                <View className={styles.patternMeta}>
                  <View className={styles.difficulty}>
                    <View className={classnames(styles.difficultyDot, styles[pattern.difficulty])} />
                    <Text className={styles.difficultyText}>{getDifficultyText(pattern.difficulty)}</Text>
                  </View>
                  <Text className={styles.usageCount}>使用 {pattern.usageCount} 次</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View className={styles.emptyState}>
          <Text className={styles.emptyText}>暂无符合条件的纹样，点击右下角 + 新增</Text>
        </View>
      )}

      <Button className={styles.addButton} onClick={handleAddPattern}>
        <Text className={styles.addIcon}>+</Text>
      </Button>
    </View>
  );
};

export default PatternLibraryPage;
