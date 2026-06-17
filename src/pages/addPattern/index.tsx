import React, { useState } from 'react';
import { View, Text, Input, Textarea, Picker, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from '@/styles/form.module.scss';
import { useAppStore } from '@/store';
import { Pattern } from '@/types';

const patternCategories = ['吉祥纹样', '花鸟纹样', '人物纹样', '几何纹样', '文字纹样', '戏曲纹样'];
const difficultyOptions = [
  { label: '简单', value: 'easy' },
  { label: '中等', value: 'medium' },
  { label: '困难', value: 'hard' }
];
const availableTags = ['传统', '现代', '经典', '吉祥', '花鸟', '人物', '祈福', '婚庆', '祝寿', '节庆'];

const AddPatternPage: React.FC = () => {
  const addPattern = useAppStore((state) => state.addPattern);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [categoryIndex, setCategoryIndex] = useState<number>(-1);
  const [meaning, setMeaning] = useState('');
  const [description, setDescription] = useState('');
  const [origin, setOrigin] = useState('');
  const [difficulty, setDifficulty] = useState<Pattern['difficulty']>('medium');
  const [difficultyIndex, setDifficultyIndex] = useState(1);
  const [tags, setTags] = useState<string[]>([]);
  const imageUrl = 'https://picsum.photos/seed/newpattern/400/400';

  const toggleTag = (tag: string) => {
    if (tags.includes(tag)) {
      setTags(tags.filter((t) => t !== tag));
    } else if (tags.length < 5) {
      setTags([...tags, tag]);
    }
  };

  const handleCancel = () => {
    Taro.navigateBack();
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      Taro.showToast({ title: '请输入纹样名称', icon: 'none' });
      return;
    }
    if (!category) {
      Taro.showToast({ title: '请选择纹样分类', icon: 'none' });
      return;
    }
    if (!meaning.trim()) {
      Taro.showToast({ title: '请输入纹样寓意', icon: 'none' });
      return;
    }

    addPattern({
      name: name.trim(),
      category,
      meaning: meaning.trim(),
      description: description.trim() || `传统${category}：${name}`,
      origin: origin.trim() || '传承民间手工艺',
      difficulty,
      imageUrl,
      tags
    });

    Taro.showToast({
      title: '花版添加成功',
      icon: 'success',
      duration: 1500,
      success: () => {
        setTimeout(() => {
          Taro.navigateBack();
        }, 1500);
      }
    });
  };

  return (
    <View className={styles.container}>
      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>基本信息</Text>
        <View className={styles.formItem}>
          <Text className={styles.formLabel}>
            <Text className={styles.formLabelRequired}>*</Text>纹样名称
          </Text>
          <Input
            className={styles.formInput}
            placeholder='请输入纹样名称，如：百子图'
            value={name}
            onInput={(e) => setName(e.detail.value)}
          />
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>
            <Text className={styles.formLabelRequired}>*</Text>纹样分类
          </Text>
          <Picker
            mode='selector'
            range={patternCategories}
            value={categoryIndex}
            onChange={(e) => {
              const idx = Number(e.detail.value);
              setCategoryIndex(idx);
              setCategory(patternCategories[idx]);
            }}
          >
            <View className={styles.pickerSelect}>
              <Text className={category ? '' : styles.pickerPlaceholder}>
                {category || '请选择分类'}
              </Text>
              <Text className={styles.pickerArrow}>›</Text>
            </View>
          </Picker>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>难度等级</Text>
          <Picker
            mode='selector'
            range={difficultyOptions.map((d) => d.label)}
            value={difficultyIndex}
            onChange={(e) => {
              const idx = Number(e.detail.value);
              setDifficultyIndex(idx);
              setDifficulty(difficultyOptions[idx].value as Pattern['difficulty']);
            }}
          >
            <View className={styles.pickerSelect}>
              <Text>{difficultyOptions[difficultyIndex].label}</Text>
              <Text className={styles.pickerArrow}>›</Text>
            </View>
          </Picker>
        </View>
      </View>

      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>纹样内容</Text>
        <View className={styles.formItem}>
          <Text className={styles.formLabel}>
            <Text className={styles.formLabelRequired}>*</Text>纹样寓意
          </Text>
          <Textarea
            className={styles.formTextarea}
            placeholder='请输入纹样的寓意和象征意义'
            value={meaning}
            onInput={(e) => setMeaning(e.detail.value)}
          />
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>纹样描述</Text>
          <Textarea
            className={styles.formTextarea}
            placeholder='请输入纹样的详细描述'
            value={description}
            onInput={(e) => setDescription(e.detail.value)}
          />
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>历史渊源</Text>
          <Input
            className={styles.formInput}
            placeholder='如：始于明清时期，流传于江南地区'
            value={origin}
            onInput={(e) => setOrigin(e.detail.value)}
          />
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>标签（最多5个）</Text>
          <View className={styles.tagList}>
            {availableTags.map((tag) => (
              <View
                key={tag}
                className={`${styles.tagItem} ${tags.includes(tag) ? styles.tagActive : ''}`}
                onClick={() => toggleTag(tag)}
              >
                <Text>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View className={styles.formButtons}>
        <Button className={styles.btnCancel} onClick={handleCancel}>
          取消
        </Button>
        <Button className={styles.btnSubmit} onClick={handleSubmit}>
          保存花版
        </Button>
      </View>
    </View>
  );
};

export default AddPatternPage;
