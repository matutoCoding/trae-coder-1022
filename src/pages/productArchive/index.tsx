import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { useAppStore } from '@/store';
import { Product } from '@/types';

const productTypes = [
  { id: 'all', name: '全部' },
  { id: '家居', name: '家居' },
  { id: '服饰', name: '服饰' },
  { id: '配饰', name: '配饰' },
  { id: '礼品', name: '礼品' }
];

const ProductArchivePage: React.FC = () => {
  const products = useAppStore((state) => state.products);
  const [activeType, setActiveType] = useState('all');

  useDidShow(() => {
    console.log('[ProductArchive] 页面显示，当前产品数量:', products.length);
  });

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      return activeType === 'all' || product.type === activeType;
    });
  }, [products, activeType]);

  const getStatusText = (status: Product['status']) => {
    const map = { in_stock: '在库', out_of_stock: '缺货', reserved: '预留' };
    return map[status];
  };

  const handleProductClick = (product: Product) => {
    console.log('[ProductArchive] 点击产品:', product.name);
    Taro.showModal({
      title: product.name,
      content: `价格：¥${product.price}\n\n规格：${product.size}\n\n材质：${product.clothType}\n\n颜色等级：${product.colorLevel}级 (${product.colorDifference})\n\n${product.description}`,
      showCancel: false,
      confirmText: '知道了'
    });
  };

  const handleAddProduct = () => {
    console.log('[ProductArchive] 跳转到新增成品页面');
    Taro.navigateTo({
      url: '/pages/addProduct/index'
    });
  };

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const totalSales = products.reduce((sum, p) => sum + p.sales, 0);
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);

  return (
    <View className={styles.container}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>成品档案</Text>
        <Text className={styles.pageSubtitle}>管理蓝印花布成品库存与销售</Text>
      </View>

      <View className={styles.summaryBar}>
        <View className={styles.summaryItem}>
          <Text className={styles.summaryNumber}>{products.length}</Text>
          <Text className={styles.summaryLabel}>产品种类</Text>
        </View>
        <View className={styles.summaryItem}>
          <Text className={styles.summaryNumber}>{totalStock}</Text>
          <Text className={styles.summaryLabel}>库存总数</Text>
        </View>
        <View className={styles.summaryItem}>
          <Text className={styles.summaryNumber}>{totalSales}</Text>
          <Text className={styles.summaryLabel}>累计销量</Text>
        </View>
        <View className={styles.summaryItem}>
          <Text className={styles.summaryNumber}>¥{(totalValue / 1000).toFixed(1)}k</Text>
          <Text className={styles.summaryLabel}>库存价值</Text>
        </View>
      </View>

      <ScrollView className={styles.filterBar} scrollX showScrollbar={false}>
        {productTypes.map(type => (
          <View
            key={type.id}
            className={classnames(styles.filterItem, activeType === type.id && styles.active)}
            onClick={() => setActiveType(type.id)}
          >
            {type.name}
          </View>
        ))}
      </ScrollView>

      {filteredProducts.length > 0 ? (
        <View className={styles.productList}>
          {filteredProducts.map(product => (
            <View
              key={product.id}
              className={styles.productCard}
              onClick={() => handleProductClick(product)}
            >
              <View className={styles.productContent}>
                <Image
                  className={styles.productImage}
                  src={product.imageUrls[0]}
                  mode='aspectFill'
                  onError={(e) => console.error('[ProductArchive] 图片加载失败:', e.detail)}
                />
                <View className={styles.productInfo}>
                  <View className={styles.productTop}>
                    <Text className={styles.productName}>{product.name}</Text>
                    <Text className={classnames(styles.statusBadge, styles[product.status])}>
                      {getStatusText(product.status)}
                    </Text>
                  </View>
                  <View className={styles.productTags}>
                    {product.tags.map((tag, index) => (
                      <Text key={index} className={styles.productTag}>{tag}</Text>
                    ))}
                  </View>
                  <View className={styles.productMeta}>
                    <View className={styles.metaRow}>
                      <Text>纹样：{product.patternName}</Text>
                      <Text>尺寸：{product.size}</Text>
                    </View>
                    <View className={styles.metaRow}>
                      <Text>材质：{product.clothType}</Text>
                      <View className={styles.colorLevel}>
                        <Text>色差：</Text>
                        <Text className={styles.level}>{product.colorLevel}级</Text>
                        <Text className={styles.delta}>{product.colorDifference}</Text>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
              <View className={styles.productBottom}>
                <Text className={styles.price}>
                  <Text className={styles.priceUnit}>¥</Text>{product.price}
                </Text>
                <View className={styles.salesInfo}>
                  <View className={styles.salesItem}>
                    <Text>库存</Text>
                    <Text className={styles.salesValue}>{product.stock}</Text>
                  </View>
                  <View className={styles.salesItem}>
                    <Text>销量</Text>
                    <Text className={styles.salesValue}>{product.sales}</Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View className={styles.emptyState}>
          <Text className={styles.emptyIcon}>📦</Text>
          <Text className={styles.emptyText}>暂无该分类的成品，点击右下角 + 新增</Text>
        </View>
      )}

      <Button className={styles.addButton} onClick={handleAddProduct}>
        <Text className={styles.addIcon}>+</Text>
      </Button>
    </View>
  );
};

export default ProductArchivePage;
