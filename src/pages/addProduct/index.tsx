import React, { useState } from 'react';
import { View, Text, Input, Textarea, Picker, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from '@/styles/form.module.scss';
import { useAppStore } from '@/store';
import { Product } from '@/types';

const productTypes = ['方巾', '桌布', '靠垫', '窗帘', '服装面料', '手提袋', '床品', '挂画'];
const clothTypes = ['纯棉平布', '纯棉斜纹布', '亚麻布', '丝绸', '棉麻混纺'];
const colorLevels = [
  { label: 'A级（无色差）', value: 'A' },
  { label: 'B级（轻微色差）', value: 'B' },
  { label: 'C级（明显色差）', value: 'C' }
];

const AddProductPage: React.FC = () => {
  const addProduct = useAppStore((state) => state.addProduct);
  const patterns = useAppStore((state) => state.patterns);

  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [typeIndex, setTypeIndex] = useState<number>(-1);
  const [patternIndex, setPatternIndex] = useState<number>(-1);
  const [clothType, setClothType] = useState('');
  const [clothIndex, setClothIndex] = useState<number>(-1);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('靛蓝色');
  const [colorDifference, setColorDifference] = useState('与标准色一致');
  const [colorLevel, setColorLevel] = useState<Product['colorLevel']>('A');
  const [colorLevelIndex, setColorLevelIndex] = useState(0);
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');

  const handleCancel = () => {
    Taro.navigateBack();
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      Taro.showToast({ title: '请输入产品名称', icon: 'none' });
      return;
    }
    if (!type) {
      Taro.showToast({ title: '请选择产品类型', icon: 'none' });
      return;
    }
    if (patternIndex < 0) {
      Taro.showToast({ title: '请选择关联花版', icon: 'none' });
      return;
    }
    if (!price || Number(price) <= 0) {
      Taro.showToast({ title: '请输入正确价格', icon: 'none' });
      return;
    }

    const pattern = patterns[patternIndex];

    addProduct({
      name: name.trim(),
      type,
      patternName: pattern.name,
      patternId: pattern.id,
      clothType: clothType || '纯棉平布',
      size: size.trim() || '标准尺寸',
      color,
      colorDifference,
      colorLevel,
      craftRecordIds: [],
      price: Number(price),
      stock: Number(stock) || 0,
      description: description.trim() || `传统蓝印花布${type}，采用${pattern.name}纹样，匠心制作。`,
      imageUrls: [pattern.imageUrl],
      tags: pattern.tags.slice(0, 3)
    });

    Taro.showToast({
      title: '成品添加成功',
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
            <Text className={styles.formLabelRequired}>*</Text>产品名称
          </Text>
          <Input
            className={styles.formInput}
            placeholder='请输入产品名称'
            value={name}
            onInput={(e) => setName(e.detail.value)}
          />
        </View>

        <View className={styles.formRow}>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>
              <Text className={styles.formLabelRequired}>*</Text>产品类型
            </Text>
            <Picker
              mode='selector'
              range={productTypes}
              value={typeIndex}
              onChange={(e) => {
                const idx = Number(e.detail.value);
                setTypeIndex(idx);
                setType(productTypes[idx]);
              }}
            >
              <View className={styles.pickerSelect}>
                <Text className={type ? '' : styles.pickerPlaceholder}>
                  {type || '请选择'}
                </Text>
                <Text className={styles.pickerArrow}>›</Text>
              </View>
            </Picker>
          </View>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>面料</Text>
            <Picker
              mode='selector'
              range={clothTypes}
              value={clothIndex}
              onChange={(e) => {
                const idx = Number(e.detail.value);
                setClothIndex(idx);
                setClothType(clothTypes[idx]);
              }}
            >
              <View className={styles.pickerSelect}>
                <Text className={clothType ? '' : styles.pickerPlaceholder}>
                  {clothType || '请选择'}
                </Text>
                <Text className={styles.pickerArrow}>›</Text>
              </View>
            </Picker>
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>
            <Text className={styles.formLabelRequired}>*</Text>关联花版
          </Text>
          <Picker
            mode='selector'
            range={patterns.map((p) => p.name)}
            value={patternIndex}
            onChange={(e) => setPatternIndex(Number(e.detail.value))}
          >
            <View className={styles.pickerSelect}>
              <Text className={patternIndex >= 0 ? '' : styles.pickerPlaceholder}>
                {patternIndex >= 0 ? patterns[patternIndex].name : '请选择花版纹样'}
              </Text>
              <Text className={styles.pickerArrow}>›</Text>
            </View>
          </Picker>
        </View>
      </View>

      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>规格与品质</Text>
        <View className={styles.formRow}>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>尺寸</Text>
            <Input
              className={styles.formInput}
              placeholder='如：50x50cm'
              value={size}
              onInput={(e) => setSize(e.detail.value)}
            />
          </View>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>颜色</Text>
            <Input
              className={styles.formInput}
              placeholder='颜色描述'
              value={color}
              onInput={(e) => setColor(e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>色差等级</Text>
          <Picker
            mode='selector'
            range={colorLevels.map((c) => c.label)}
            value={colorLevelIndex}
            onChange={(e) => {
              const idx = Number(e.detail.value);
              setColorLevelIndex(idx);
              setColorLevel(colorLevels[idx].value as Product['colorLevel']);
            }}
          >
            <View className={styles.pickerSelect}>
              <Text>{colorLevels[colorLevelIndex].label}</Text>
              <Text className={styles.pickerArrow}>›</Text>
            </View>
          </Picker>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>色差说明</Text>
          <Input
            className={styles.formInput}
            placeholder='色差详细描述'
            value={colorDifference}
            onInput={(e) => setColorDifference(e.detail.value)}
          />
        </View>
      </View>

      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>价格库存</Text>
        <View className={styles.formRow}>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>
              <Text className={styles.formLabelRequired}>*</Text>售价（元）
            </Text>
            <Input
              className={styles.formInput}
              type='digit'
              placeholder='请输入价格'
              value={price}
              onInput={(e) => setPrice(e.detail.value)}
            />
          </View>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>库存数量</Text>
            <Input
              className={styles.formInput}
              type='number'
              placeholder='请输入库存'
              value={stock}
              onInput={(e) => setStock(e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>产品描述</Text>
          <Textarea
            className={styles.formTextarea}
            placeholder='请输入产品详细描述'
            value={description}
            onInput={(e) => setDescription(e.detail.value)}
          />
        </View>
      </View>

      <View className={styles.formButtons}>
        <Button className={styles.btnCancel} onClick={handleCancel}>
          取消
        </Button>
        <Button className={styles.btnSubmit} onClick={handleSubmit}>
          保存成品
        </Button>
      </View>
    </View>
  );
};

export default AddProductPage;
