import React, { useState } from 'react';
import { View, Text, Input, Textarea, Picker, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from '@/styles/form.module.scss';
import { useAppStore } from '@/store';
import { CraftType } from '@/types';

const craftTypeMap: Record<CraftType, { name: string; icon: string }> = {
  carving: { name: '刻版', icon: '🪚' },
  paste: { name: '刮浆', icon: '🥣' },
  dye: { name: '染制', icon: '🌀' },
  dry: { name: '晾晒', icon: '☀️' }
};

const qualityOptions = [
  { label: '优秀', value: 'excellent' },
  { label: '良好', value: 'good' },
  { label: '一般', value: 'normal' }
];

const AddCraftRecordPage: React.FC = () => {
  const router = useRouter();
  const patterns = useAppStore((state) => state.patterns);
  const addCarvingRecord = useAppStore((state) => state.addCarvingRecord);
  const addPasteRecord = useAppStore((state) => state.addPasteRecord);
  const addDyeRecord = useAppStore((state) => state.addDyeRecord);
  const addDryRecord = useAppStore((state) => state.addDryRecord);

  const typeParam = (router.params.type as CraftType) || 'carving';

  const [craftType, setCraftType] = useState<CraftType>(typeParam);
  const [craftTypeIndex, setCraftTypeIndex] = useState(() => {
    const types: CraftType[] = ['carving', 'paste', 'dye', 'dry'];
    return types.indexOf(typeParam);
  });
  const [patternIndex, setPatternIndex] = useState(0);
  const [artisan, setArtisan] = useState('张师傅');
  const [notes, setNotes] = useState('');
  const [qualityIndex, setQualityIndex] = useState(0);

  const [material, setMaterial] = useState('桐木板');
  const [tool, setTool] = useState('刻刀套装');
  const [duration, setDuration] = useState('480');

  const [lime, setLime] = useState('30');
  const [soybean, setSoybean] = useState('20');
  const [water, setWater] = useState('50');
  const [viscosity, setViscosity] = useState('适中');
  const [thickness, setThickness] = useState('0.5mm');
  const [scrapeTool, setScrapeTool] = useState('牛角刮板');
  const [clothType, setClothType] = useState('纯棉平布');
  const [clothSize, setClothSize] = useState('100x100cm');

  const [indigoContent, setIndigoContent] = useState('3');
  const [temperature, setTemperature] = useState('25');
  const [phValue, setPhValue] = useState('10.5');
  const [dipCount, setDipCount] = useState('8');
  const [vatMaintenance, setVatMaintenance] = useState('每日检测pH值');

  const [weather, setWeather] = useState('晴天');
  const [dryTemperature, setDryTemperature] = useState('28');
  const [humidity, setHumidity] = useState('60');
  const [ashScrapeTool, setAshScrapeTool] = useState('竹片刮刀');
  const [ashScrapeCount, setAshScrapeCount] = useState('3');
  const [washingMethod, setWashingMethod] = useState('清水冲洗');
  const [softening, setSoftening] = useState('捶打软化');
  const [dryDuration, setDryDuration] = useState('360');

  const now = new Date();
  const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const [startTime, setStartTime] = useState(timeStr);
  const [endTime, setEndTime] = useState(timeStr);

  const handleCancel = () => {
    Taro.navigateBack();
  };

  const handleSubmit = () => {
    const pattern = patterns[patternIndex];
    if (!pattern) {
      Taro.showToast({ title: '请选择关联花版', icon: 'none' });
      return;
    }

    const quality = qualityOptions[qualityIndex].value as 'excellent' | 'good' | 'normal';
    const baseData = {
      patternId: pattern.id,
      patternName: pattern.name,
      startTime,
      endTime,
      quality,
      notes: notes || '按标准工艺完成',
      imageUrl: pattern.imageUrl,
      artisan
    };

    switch (craftType) {
      case 'carving':
        addCarvingRecord({
          ...baseData,
          material,
          thickness: '3mm',
          tool,
          duration: Number(duration) || 480,
          hollowTechnique: '平刻+阴阳刻结合'
        });
        break;
      case 'paste':
        addPasteRecord({
          ...baseData,
          formula: '石灰+黄豆防染浆',
          ingredients: {
            lime: Number(lime) || 30,
            soybean: Number(soybean) || 20,
            water: Number(water) || 50,
            other: ''
          },
          viscosity,
          thickness,
          scrapeTool,
          clothType,
          clothSize
        });
        break;
      case 'dye':
        const count = Number(dipCount) || 8;
        const dipRecords = Array.from({ length: count }, (_, i) => ({
          order: i + 1,
          duration: 3,
          oxidationTime: i < 2 ? 5 : i < 5 ? 8 : 10,
          colorDepth: i < 2 ? '浅蓝' : i < 4 ? '天蓝' : i < 6 ? '靛蓝' : '藏青'
        }));
        addDyeRecord({
          ...baseData,
          pasteRecordId: '',
          indigoFormula: '靛蓝+石灰+米酒发酵',
          indigoContent: Number(indigoContent) || 3,
          temperature: Number(temperature) || 25,
          phValue: Number(phValue) || 10.5,
          dipCount: count,
          dipRecords,
          vatMaintenance,
          colorResult: dipRecords[dipRecords.length - 1].colorDepth
        });
        break;
      case 'dry':
        addDryRecord({
          ...baseData,
          dyeRecordId: '',
          weather,
          temperature: Number(dryTemperature) || 28,
          humidity: Number(humidity) || 60,
          duration: Number(dryDuration) || 360,
          ashScrapeTool,
          ashScrapeCount: Number(ashScrapeCount) || 3,
          washingMethod,
          softening
        });
        break;
    }

    Taro.showToast({
      title: `${craftTypeMap[craftType].name}记录已保存`,
      icon: 'success',
      duration: 1500,
      success: () => {
        setTimeout(() => {
          Taro.navigateBack();
        }, 1500);
      }
    });
  };

  const craftTypes: CraftType[] = ['carving', 'paste', 'dye', 'dry'];

  return (
    <View className={styles.container}>
      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>工艺类型</Text>
        <View className={styles.formItem}>
          <Picker
            mode='selector'
            range={craftTypes.map((t) => `${craftTypeMap[t].icon} ${craftTypeMap[t].name}`)}
            value={craftTypeIndex}
            onChange={(e) => {
              const idx = Number(e.detail.value);
              setCraftTypeIndex(idx);
              setCraftType(craftTypes[idx]);
            }}
          >
            <View className={styles.pickerSelect}>
              <Text>{craftTypeMap[craftType].icon} {craftTypeMap[craftType].name}</Text>
              <Text className={styles.pickerArrow}>›</Text>
            </View>
          </Picker>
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
              <Text>{patterns[patternIndex]?.name || '请选择'}</Text>
              <Text className={styles.pickerArrow}>›</Text>
            </View>
          </Picker>
        </View>

        <View className={styles.formRow}>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>开始时间</Text>
            <Input
              className={styles.formInput}
              value={startTime}
              onInput={(e) => setStartTime(e.detail.value)}
            />
          </View>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>结束时间</Text>
            <Input
              className={styles.formInput}
              value={endTime}
              onInput={(e) => setEndTime(e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formRow}>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>负责师傅</Text>
            <Input
              className={styles.formInput}
              value={artisan}
              onInput={(e) => setArtisan(e.detail.value)}
            />
          </View>
          <View className={styles.formRowItem}>
            <Text className={styles.formLabel}>质量评级</Text>
            <Picker
              mode='selector'
              range={qualityOptions.map((q) => q.label)}
              value={qualityIndex}
              onChange={(e) => setQualityIndex(Number(e.detail.value))}
            >
              <View className={styles.pickerSelect}>
                <Text>{qualityOptions[qualityIndex].label}</Text>
                <Text className={styles.pickerArrow}>›</Text>
              </View>
            </Picker>
          </View>
        </View>
      </View>

      {craftType === 'carving' && (
        <View className={styles.formSection}>
          <Text className={styles.sectionTitle}>刻版参数</Text>
          <View className={styles.formRow}>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>板材材质</Text>
              <Input
                className={styles.formInput}
                value={material}
                onInput={(e) => setMaterial(e.detail.value)}
              />
            </View>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>刀具</Text>
              <Input
                className={styles.formInput}
                value={tool}
                onInput={(e) => setTool(e.detail.value)}
              />
            </View>
          </View>
          <View className={styles.formItem}>
            <Text className={styles.formLabel}>耗时（分钟）</Text>
            <Input
              className={styles.formInput}
              type='number'
              value={duration}
              onInput={(e) => setDuration(e.detail.value)}
            />
          </View>
        </View>
      )}

      {craftType === 'paste' && (
        <View className={styles.formSection}>
          <Text className={styles.sectionTitle}>刮浆参数</Text>
          <Text className={styles.formLabel}>防染浆配方比例（%）</Text>
          <View className={styles.formRow}>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>石灰</Text>
              <Input
                className={styles.formInput}
                type='digit'
                value={lime}
                onInput={(e) => setLime(e.detail.value)}
              />
            </View>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>黄豆</Text>
              <Input
                className={styles.formInput}
                type='digit'
                value={soybean}
                onInput={(e) => setSoybean(e.detail.value)}
              />
            </View>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>水</Text>
              <Input
                className={styles.formInput}
                type='digit'
                value={water}
                onInput={(e) => setWater(e.detail.value)}
              />
            </View>
          </View>
          <View className={styles.formRow}>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>粘稠度</Text>
              <Input
                className={styles.formInput}
                value={viscosity}
                onInput={(e) => setViscosity(e.detail.value)}
              />
            </View>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>浆层厚度</Text>
              <Input
                className={styles.formInput}
                value={thickness}
                onInput={(e) => setThickness(e.detail.value)}
              />
            </View>
          </View>
          <View className={styles.formRow}>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>刮板</Text>
              <Input
                className={styles.formInput}
                value={scrapeTool}
                onInput={(e) => setScrapeTool(e.detail.value)}
              />
            </View>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>布料类型</Text>
              <Input
                className={styles.formInput}
                value={clothType}
                onInput={(e) => setClothType(e.detail.value)}
              />
            </View>
          </View>
          <View className={styles.formItem}>
            <Text className={styles.formLabel}>布料尺寸</Text>
            <Input
              className={styles.formInput}
              value={clothSize}
              onInput={(e) => setClothSize(e.detail.value)}
            />
          </View>
        </View>
      )}

      {craftType === 'dye' && (
        <View className={styles.formSection}>
          <Text className={styles.sectionTitle}>染制参数</Text>
          <View className={styles.formRow}>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>靛蓝含量（%）</Text>
              <Input
                className={styles.formInput}
                type='digit'
                value={indigoContent}
                onInput={(e) => setIndigoContent(e.detail.value)}
              />
            </View>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>温度（°C）</Text>
              <Input
                className={styles.formInput}
                type='digit'
                value={temperature}
                onInput={(e) => setTemperature(e.detail.value)}
              />
            </View>
          </View>
          <View className={styles.formRow}>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>pH值</Text>
              <Input
                className={styles.formInput}
                type='digit'
                value={phValue}
                onInput={(e) => setPhValue(e.detail.value)}
              />
            </View>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>浸染次数</Text>
              <Input
                className={styles.formInput}
                type='number'
                value={dipCount}
                onInput={(e) => setDipCount(e.detail.value)}
              />
            </View>
          </View>
          <View className={styles.formItem}>
            <Text className={styles.formLabel}>染缸养护</Text>
            <Input
              className={styles.formInput}
              value={vatMaintenance}
              onInput={(e) => setVatMaintenance(e.detail.value)}
            />
          </View>
        </View>
      )}

      {craftType === 'dry' && (
        <View className={styles.formSection}>
          <Text className={styles.sectionTitle}>晾晒参数</Text>
          <View className={styles.formRow}>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>天气</Text>
              <Input
                className={styles.formInput}
                value={weather}
                onInput={(e) => setWeather(e.detail.value)}
              />
            </View>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>温度（°C）</Text>
              <Input
                className={styles.formInput}
                type='digit'
                value={dryTemperature}
                onInput={(e) => setDryTemperature(e.detail.value)}
              />
            </View>
          </View>
          <View className={styles.formRow}>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>湿度（%）</Text>
              <Input
                className={styles.formInput}
                type='digit'
                value={humidity}
                onInput={(e) => setHumidity(e.detail.value)}
              />
            </View>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>晾晒时长（分钟）</Text>
              <Input
                className={styles.formInput}
                type='number'
                value={dryDuration}
                onInput={(e) => setDryDuration(e.detail.value)}
              />
            </View>
          </View>
          <View className={styles.formRow}>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>刮灰工具</Text>
              <Input
                className={styles.formInput}
                value={ashScrapeTool}
                onInput={(e) => setAshScrapeTool(e.detail.value)}
              />
            </View>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>刮灰次数</Text>
              <Input
                className={styles.formInput}
                type='number'
                value={ashScrapeCount}
                onInput={(e) => setAshScrapeCount(e.detail.value)}
              />
            </View>
          </View>
          <View className={styles.formRow}>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>水洗方式</Text>
              <Input
                className={styles.formInput}
                value={washingMethod}
                onInput={(e) => setWashingMethod(e.detail.value)}
              />
            </View>
            <View className={styles.formRowItem}>
              <Text className={styles.formLabel}>柔软处理</Text>
              <Input
                className={styles.formInput}
                value={softening}
                onInput={(e) => setSoftening(e.detail.value)}
              />
            </View>
          </View>
        </View>
      )}

      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>备注</Text>
        <View className={styles.formItem}>
          <Textarea
            className={styles.formTextarea}
            placeholder='工艺备注、注意事项等'
            value={notes}
            onInput={(e) => setNotes(e.detail.value)}
          />
        </View>
      </View>

      <View className={styles.formButtons}>
        <Button className={styles.btnCancel} onClick={handleCancel}>
          取消
        </Button>
        <Button className={styles.btnSubmit} onClick={handleSubmit}>
          保存记录
        </Button>
      </View>
    </View>
  );
};

export default AddCraftRecordPage;
