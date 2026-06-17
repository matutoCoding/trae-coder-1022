import React, { useState } from 'react';
import { View, Text, Input, Textarea, Picker, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from '@/styles/form.module.scss';
import { useAppStore } from '@/store';

const productTypes = ['方巾', '桌布', '靠垫', '窗帘', '服装面料', '手提袋', '床品', '挂画', '服饰定制', '家纺定制'];

const AddOrderPage: React.FC = () => {
  const addOrder = useAppStore((state) => state.addOrder);
  const patterns = useAppStore((state) => state.patterns);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [productType, setProductType] = useState('');
  const [typeIndex, setTypeIndex] = useState<number>(-1);
  const [patternIndex, setPatternIndex] = useState<number>(-1);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('靛蓝色');
  const [requirements, setRequirements] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [price, setPrice] = useState('');
  const [deposit, setDeposit] = useState('');
  const [expectedTime, setExpectedTime] = useState('');

  const handleCancel = () => {
    Taro.navigateBack();
  };

  const handleSubmit = () => {
    if (!customerName.trim()) {
      Taro.showToast({ title: '请输入客户姓名', icon: 'none' });
      return;
    }
    if (!customerPhone.trim() || !/^1\d{10}$/.test(customerPhone)) {
      Taro.showToast({ title: '请输入正确手机号', icon: 'none' });
      return;
    }
    if (!productType) {
      Taro.showToast({ title: '请选择产品类型', icon: 'none' });
      return;
    }
    if (patternIndex < 0) {
      Taro.showToast({ title: '请选择花版纹样', icon: 'none' });
      return;
    }
    if (!quantity || Number(quantity) <= 0) {
      Taro.showToast({ title: '请输入正确数量', icon: 'none' });
      return;
    }
    if (!price || Number(price) <= 0) {
      Taro.showToast({ title: '请输入正确价格', icon: 'none' });
      return;
    }

    const pattern = patterns[patternIndex];
    const qty = Number(quantity);
    const totalPrice = Number(price);
    const depositAmount = deposit ? Number(deposit) : Math.floor(totalPrice * 0.3);

    addOrder({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      productType,
      patternId: pattern.id,
      patternName: pattern.name,
      size: size.trim() || '标准尺寸',
      color,
      requirements: requirements.trim() || '按标准工艺制作',
      quantity: qty,
      price: totalPrice,
      deposit: depositAmount,
      expectedTime: expectedTime.trim() || '15个工作日内',
      notes: '',
      imageUrls: [pattern.imageUrl]
    });

    Taro.showToast({
      title: '订单创建成功',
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
        <Text className={styles.sectionTitle}>客户信息</Text>
        <View className={styles.formRow}>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>
              <Text className={styles.formLabelRequired}>*</Text>客户姓名
            </Text>
            <Input
              className={styles.formInput}
              placeholder='请输入姓名'
              value={customerName}
              onInput={(e) => setCustomerName(e.detail.value)}
            />
          </View>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>
              <Text className={styles.formLabelRequired}>*</Text>联系电话
            </Text>
            <Input
              className={styles.formInput}
              type='number'
              maxlength={11}
              placeholder='请输入手机号'
              value={customerPhone}
              onInput={(e) => setCustomerPhone(e.detail.value)}
            />
          </View>
        </View>
      </View>

      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>定制内容</Text>
        <View className={styles.formItem}>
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
              setProductType(productTypes[idx]);
            }}
          >
            <View className={styles.pickerSelect}>
              <Text className={productType ? '' : styles.pickerPlaceholder}>
                {productType || '请选择产品类型'}
              </Text>
              <Text className={styles.pickerArrow}>›</Text>
            </View>
          </Picker>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>
            <Text className={styles.formLabelRequired}>*</Text>花版纹样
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
              placeholder='颜色要求'
              value={color}
              onInput={(e) => setColor(e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>定制要求</Text>
          <Textarea
            className={styles.formTextarea}
            placeholder='请详细描述定制要求，如特殊尺寸、纹样调整等'
            value={requirements}
            onInput={(e) => setRequirements(e.detail.value)}
          />
        </View>
      </View>

      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>价格与交付</Text>
        <View className={styles.formRow}>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>
              <Text className={styles.formLabelRequired}>*</Text>数量
            </Text>
            <Input
              className={styles.formInput}
              type='number'
              placeholder='件数'
              value={quantity}
              onInput={(e) => setQuantity(e.detail.value)}
            />
          </View>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>
              <Text className={styles.formLabelRequired}>*</Text>总价（元）
            </Text>
            <Input
              className={styles.formInput}
              type='digit'
              placeholder='订单总价'
              value={price}
              onInput={(e) => setPrice(e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formRow}>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>定金（元）</Text>
            <Input
              className={styles.formInput}
              type='digit'
              placeholder='默认30%'
              value={deposit}
              onInput={(e) => setDeposit(e.detail.value)}
            />
          </View>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>预计交付</Text>
            <Input
              className={styles.formInput}
              placeholder='如：15个工作日'
              value={expectedTime}
              onInput={(e) => setExpectedTime(e.detail.value)}
            />
          </View>
        </View>
      </View>

      <View className={styles.formButtons}>
        <Button className={styles.btnCancel} onClick={handleCancel}>
          取消
        </Button>
        <Button className={styles.btnSubmit} onClick={handleSubmit}>
          创建订单
        </Button>
      </View>
    </View>
  );
};

export default AddOrderPage;
