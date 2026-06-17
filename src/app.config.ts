export default defineAppConfig({
  pages: [
    'pages/patternLibrary/index',
    'pages/craftRecord/index',
    'pages/productArchive/index',
    'pages/customOrder/index',
    'pages/carvingDetail/index',
    'pages/pasteDetail/index',
    'pages/dyeDetail/index',
    'pages/dryDetail/index',
    'pages/experience/index',
    'pages/addPattern/index',
    'pages/addProduct/index',
    'pages/addOrder/index',
    'pages/addCraftRecord/index',
    'pages/myBookings/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#2C5282',
    navigationBarTitleText: '蓝印花布染坊',
    navigationBarTextStyle: 'white',
    backgroundColor: '#F5F2EB'
  },
  tabBar: {
    color: '#718096',
    selectedColor: '#2C5282',
    backgroundColor: '#FFFFFF',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/patternLibrary/index',
        text: '花版库'
      },
      {
        pagePath: 'pages/craftRecord/index',
        text: '工艺记录'
      },
      {
        pagePath: 'pages/productArchive/index',
        text: '成品档案'
      },
      {
        pagePath: 'pages/customOrder/index',
        text: '定制订单'
      }
    ]
  }
})
