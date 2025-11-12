// Activity data structure
const activities = {
  day1: [
    { time: '23:00 - 06:00', activity: '台北桃園→峇里島', type: '飛行', duration: '5.5小時', costTotal: 14000, costPerPerson: 3500, notes: '經濟艙直飛，登機前2小時到達機場', advice: '須提早出門', excitement: null },
    { time: '06:00 - 08:00', activity: '入境手續+提領行李', type: '行政', duration: '2小時', costTotal: 0, costPerPerson: 0, notes: '辦理入境、過海關、領行李', advice: '備妥護照/簽證文件', excitement: null },
    { time: '08:00 - 08:30', activity: '機場→庫塔住宿', type: '交通', duration: '30分鐘', costTotal: 800, costPerPerson: 200, notes: '可預訂Klook機場接送或包車', advice: '也可搭共乘計程車便宜200-300元/人', excitement: null },
    { time: '08:30 - 11:00', activity: 'Check-in+早餐+休息', type: '住宿', duration: '2.5小時', costTotal: 3600, costPerPerson: 900, notes: '辦理Check-in、盥洗、短暫休息(4晚)', advice: '確認Wi-Fi和冷氣', excitement: '☆' },
    { time: '11:00 - 12:30', activity: '海灘踩點+購物', type: '活動', duration: '1.5小時', costTotal: 0, costPerPerson: 0, notes: '走路去庫塔海灘看浪況，購買防蚊液', advice: '了解衝浪地點', excitement: null },
    { time: '12:30 - 14:00', activity: '午餐', type: '餐飲', duration: '1.5小時', costTotal: 150, costPerPerson: 37.5, notes: '當地中等餐廳或便利商店', advice: '補充能量', excitement: null },
    { time: '14:00 - 18:00', activity: '休息+調整時差', type: '休息', duration: '4小時', costTotal: 0, costPerPerson: 0, notes: '房間休息、拍照分享、計畫隔天活動', advice: '適應當地環境', excitement: null },
    { time: '18:00 - 20:00', activity: '晚餐', type: '餐飲', duration: '2小時', costTotal: 250, costPerPerson: 62.5, notes: 'Beachwalk購物中心或海灘餐廳', advice: '享受晚餐氛圍', excitement: null }
  ],
  day2: [
    { time: '06:00 - 07:00', activity: '起床+早餐', type: '準備', duration: '1小時', costTotal: 80, costPerPerson: 20, notes: '民宿簡易早餐或便利商店', advice: '準備衝浪用品', excitement: null },
    { time: '07:00 - 07:15', activity: '步行至衝浪點', type: '交通', duration: '15分鐘', costTotal: 0, costPerPerson: 0, notes: '庫塔海灘離住宿不超過500m', advice: '提前到達集合點', excitement: null },
    { time: '07:30 - 09:30', activity: '衝浪課程(2小時)', type: '活動', duration: '2小時', costTotal: 1600, costPerPerson: 400, notes: '4人團體課程，含教練、板、防磨衣、保險', advice: '建議此時段浪況穩定', excitement: '★★★' },
    { time: '09:30 - 10:00', activity: '盥洗+回住宿', type: '盥洗', duration: '30分鐘', costTotal: 50, costPerPerson: 12.5, notes: '衝浪學校有淋浴間或快速回住宿', advice: '使用淡水沖洗', excitement: null },
    { time: '10:00 - 11:00', activity: '早午餐+休息', type: '餐飲', duration: '1小時', costTotal: 180, costPerPerson: 45, notes: '住宿附近餐廳或咖啡廳', advice: '補充體力', excitement: null },
    { time: '11:00 - 14:00', activity: '休息+準備', type: '休息', duration: '3小時', costTotal: 0, costPerPerson: 0, notes: '房間休息、更衣、查詢路線', advice: '準備下午跳傘', excitement: null },
    { time: '14:00 - 14:30', activity: '庫塔→Trans Studio(包車)', type: '交通', duration: '30分鐘', costTotal: 1200, costPerPerson: 300, notes: '4人包車，距離約15km', advice: '中午包車司機通常不忙', excitement: null },
    { time: '14:30 - 15:00', activity: '到達+Check-in+說明', type: '行政', duration: '30分鐘', costTotal: 0, costPerPerson: 0, notes: '到達Trans Studio、辦理簽到、安全說明', advice: '務必提前到達', excitement: null },
    { time: '15:00 - 15:45', activity: '室內跳傘(iFly)體驗', type: '活動', duration: '45分鐘', costTotal: 6000, costPerPerson: 1500, notes: '2次飛行×40秒，含教練指導和照片', advice: '提前15分鐘到達準備區', excitement: '★★★★' },
    { time: '15:45 - 16:30', activity: '回顧照片+購買紀念品', type: '活動', duration: '45分鐘', costTotal: 200, costPerPerson: 50, notes: '購買高畫質照片或影片光碟(可選)', advice: '可不購買以控制成本', excitement: null },
    { time: '16:30 - 17:15', activity: 'Trans Studio→庫塔(包車)', type: '交通', duration: '45分鐘', costTotal: 0, costPerPerson: 0, notes: '返回庫塔住宿', advice: '下午晚點接送費用可能較低', excitement: null },
    { time: '17:15 - 18:30', activity: '盥洗+按摩', type: '放鬆', duration: '1.25小時', costTotal: 600, costPerPerson: 150, notes: '住宿內或庫塔區域按摩院，60分鐘full body', advice: '紓解肌肉疲勞', excitement: null },
    { time: '18:30 - 20:30', activity: '晚餐', type: '餐飲', duration: '2小時', costTotal: 350, costPerPerson: 87.5, notes: '中等海景餐廳或烤肉餐廳', advice: '慶祝完成跳傘', excitement: null }
  ],
  day3: [
    { time: '05:30 - 06:15', activity: '起床+快速早餐', type: '準備', duration: '45分鐘', costTotal: 80, costPerPerson: 20, notes: '便利商店或住宿便餐', advice: '儘早出發趕船班', excitement: null },
    { time: '06:15 - 06:30', activity: '步行至衝浪點', type: '交通', duration: '15分鐘', costTotal: 0, costPerPerson: 0, notes: '庫塔海灘', advice: '提前集合', excitement: null },
    { time: '06:30 - 08:30', activity: '衝浪課程(2小時)', type: '活動', duration: '2小時', costTotal: 1600, costPerPerson: 400, notes: '4人團體課程', advice: '盡早完成以趕上船班', excitement: '★★★' },
    { time: '08:30 - 09:00', activity: '快速盥洗', type: '盥洗', duration: '30分鐘', costTotal: 0, costPerPerson: 0, notes: '衝浪學校淋浴間或簡易沖洗', advice: '帶濕衣服去船上', excitement: null },
    { time: '09:00 - 09:30', activity: '回住宿拿行李+便衣', type: '準備', duration: '30分鐘', costTotal: 0, costPerPerson: 0, notes: '換衣服、拿防曬、相機、零食', advice: '準備高空彈跳', excitement: null },
    { time: '09:30 - 10:00', activity: '庫塔→沙努爾港(包車)', type: '交通', duration: '30分鐘', costTotal: 800, costPerPerson: 200, notes: '距離約10km，提前預訂', advice: '沙努爾港停車費100k盾/人', excitement: null },
    { time: '10:00 - 10:30', activity: '船票購買+登船準備', type: '行政', duration: '30分鐘', costTotal: 1600, costPerPerson: 400, notes: 'Klook預訂每人約350-400元(往返含登島費)', advice: '預訂可節省時間', excitement: null },
    { time: '10:30 - 11:15', activity: '快艇至佩尼達島', type: '交通', duration: '45分鐘', costTotal: 1600, costPerPerson: 400, notes: '含登島費25k盾/人', advice: '需1小時前報到', excitement: null },
    { time: '11:15 - 11:45', activity: '登島+集合點', type: '行政', duration: '30分鐘', costTotal: 100, costPerPerson: 25, notes: 'Extreme Park Bali接駁或當地機車司機', advice: '務必聯繫事先預訂方', excitement: null },
    { time: '11:45 - 12:15', activity: '安全說明+設備檢查', type: '準備', duration: '30分鐘', costTotal: 0, costPerPerson: 0, notes: '重要安全指導', advice: '務必認真聽講，最大體重120kg', excitement: null },
    { time: '12:15 - 12:50', activity: '高空彈跳體驗(130m懸崖)', type: '活動', duration: '35分鐘', costTotal: 10800, costPerPerson: 2700, notes: '130m懸崖跳，含教練、安全設備、基礎照片', advice: '人生必體驗！', excitement: '★★★★★' },
    { time: '12:50 - 13:30', activity: '補充照片+紀念', type: '活動', duration: '40分鐘', costTotal: 1600, costPerPerson: 400, notes: '購買GoPro/手機完整影片，約400k盾/人(可選)', advice: '可省略以控制成本', excitement: null },
    { time: '13:30 - 14:30', activity: '午餐+景點停留', type: '餐飲+景點', duration: '1小時', costTotal: 250, costPerPerson: 62.5, notes: 'Kelingking Beach自助便餐或Atuh Beach打卡', advice: '拍照休息', excitement: null },
    { time: '14:30 - 15:15', activity: '返回沙努爾港(機車包)', type: '交通', duration: '45分鐘', costTotal: 400, costPerPerson: 100, notes: '當地司機或包車15:30班快艇', advice: '提前30分鐘到港', excitement: null },
    { time: '15:30 - 16:15', activity: '快艇返回沙努爾', type: '交通', duration: '45分鐘', costTotal: 1600, costPerPerson: 400, notes: '回程船班', advice: '預留時間充足', excitement: null },
    { time: '16:15 - 17:00', activity: '沙努爾→庫塔(包車/Grab)', type: '交通', duration: '45分鐘', costTotal: 800, costPerPerson: 200, notes: '返回庫塔住宿', advice: '可選擇Grab叫車省成本', excitement: null },
    { time: '17:00 - 18:30', activity: '盥洗+休息', type: '休息', duration: '1.5小時', costTotal: 0, costPerPerson: 0, notes: '淋浴、換衣、放鬆', advice: '今日體力消耗最大', excitement: null },
    { time: '18:30 - 20:00', activity: '輕食晚餐', type: '餐飲', duration: '1.5小時', costTotal: 200, costPerPerson: 50, notes: '簡餐、餃子或海鮮粥', advice: '不要太飽，補充水分', excitement: null }
  ],
  day4: [
    { time: '06:00 - 06:45', activity: '起床+早餐', type: '準備', duration: '45分鐘', costTotal: 80, costPerPerson: 20, notes: '便利商店或住宿便餐', advice: '活力充沛', excitement: null },
    { time: '06:45 - 07:00', activity: '步行至衝浪點', type: '交通', duration: '15分鐘', costTotal: 0, costPerPerson: 0, notes: '庫塔海灘', advice: '集合', excitement: null },
    { time: '07:00 - 09:00', activity: '衝浪課程(2小時)', type: '活動', duration: '2小時', costTotal: 1600, costPerPerson: 400, notes: '4人團體課程', advice: '已是熟手，體驗應更順暢', excitement: '★★★' },
    { time: '09:00 - 09:45', activity: '盥洗+早午餐', type: '盥洗+餐飲', duration: '45分鐘', costTotal: 150, costPerPerson: 37.5, notes: '衝浪學校盥洗+咖啡廳早餐', advice: '補充能量', excitement: null },
    { time: '09:45 - 12:00', activity: '休息+選擇下午活動', type: '休息', duration: '2.25小時', costTotal: 0, costPerPerson: 0, notes: '根據天氣和體力決定', advice: '準備下午活動', excitement: null },
    { time: '17:30 - 19:00', activity: '晚餐(依選項調整)', type: '餐飲', duration: '1.5小時', costTotal: 350, costPerPerson: 87.5, notes: '金巴蘭海灘海鮮餐廳或庫塔區域', advice: '必體驗峇里島經典', excitement: null },
    { time: '19:00 - 20:30', activity: '夜生活or按摩', type: '娛樂/放鬆', duration: '1.5小時', costTotal: 300, costPerPerson: 75, notes: 'SPA按摩or輕鬆酒吧', advice: '準備最後一晚', excitement: null }
  ],
  day5: [
    { time: '06:00 - 06:45', activity: '起床+早餐', type: '準備', duration: '45分鐘', costTotal: 80, costPerPerson: 20, notes: '便利商店或住宿早餐', advice: '最後一次衝浪', excitement: null },
    { time: '06:45 - 07:00', activity: '步行至衝浪點', type: '交通', duration: '15分鐘', costTotal: 0, costPerPerson: 0, notes: '庫塔海灘', advice: '集合', excitement: null },
    { time: '07:00 - 09:00', activity: '衝浪課程(最後2小時)', type: '活動', duration: '2小時', costTotal: 1600, costPerPerson: 400, notes: '4人團體課程or私人練習', advice: '技術應明顯進步', excitement: '★★★' },
    { time: '09:00 - 09:45', activity: '盥洗+用餐', type: '盥洗+餐飲', duration: '45分鐘', costTotal: 150, costPerPerson: 37.5, notes: '衝浪學校or住宿周邊', advice: '最後海灘餐飲', excitement: null },
    { time: '09:45 - 12:00', activity: '回住宿+checkout', type: '準備', duration: '2.25小時', costTotal: 0, costPerPerson: 0, notes: '打包行李、寄存行李', advice: '飯店可保管至上機前', excitement: null },
    { time: '12:00 - 13:30', activity: '午餐', type: '餐飲', duration: '1.5小時', costTotal: 200, costPerPerson: 50, notes: '購物中心or餐廳', advice: '輕鬆用餐', excitement: null },
    { time: '16:30 - 17:00', activity: '回住宿+取行李', type: '準備', duration: '30分鐘', costTotal: 0, costPerPerson: 0, notes: 'Grab叫車or步行', advice: '取寄存行李', excitement: null },
    { time: '17:00 - 17:30', activity: '簡餐/輕食', type: '餐飲', duration: '30分鐘', costTotal: 100, costPerPerson: 25, notes: '快速用餐', advice: '不要吃太飽', excitement: null },
    { time: '17:30 - 18:15', activity: '庫塔→機場(包車or Grab)', type: '交通', duration: '45分鐘', costTotal: 800, costPerPerson: 200, notes: '距離約13km，晚間交通順暢', advice: '提前2小時到機場', excitement: null },
    { time: '18:15 - 20:00', activity: '機場check-in+海關', type: '行政', duration: '1.45小時', costTotal: 0, costPerPerson: 0, notes: '行李托運、安檢、海關', advice: '保持警惕', excitement: null },
    { time: '20:00 - 23:59', activity: '候機+免稅店逛街', type: '準備', duration: '4小時', costTotal: 300, costPerPerson: 75, notes: '購買最後紀念品、免稅酒、小食', advice: '放鬆心情', excitement: null }
  ],
  day6: [
    { time: '23:59 - 06:30+1', activity: '峇里島→台北(飛行)', type: '飛行', duration: '6小時', costTotal: 0, costPerPerson: 0, notes: '回程班機，抵達桃園同日早上6:30', advice: '含於去程機票', excitement: null },
    { time: '06:30 - 07:30', activity: '入境手續+領行李', type: '行政', duration: '1小時', costTotal: 0, costPerPerson: 0, notes: '過海關、領行李、出關', advice: '-', excitement: null },
    { time: '07:30 - 08:30', activity: '機場→家(接駁or自駕)', type: '交通', duration: '1小時', costTotal: 300, costPerPerson: 75, notes: '機場接駁車or自行開車回家', advice: '-', excitement: null }
  ]
};

// Flexible options for Day 4
const day4Options = [
  { id: 'paragliding', name: '飛行傘體驗 (Timbis海灘)', time: '12:00 - 17:00', duration: '5小時', type: '活動', costTotal: 5500, costPerPerson: 1375, notes: '1小時車程去Timbis海灘，10-15分飛行+空拍照片/影片', advice: '天氣佳刺激度★★★★', excitement: '★★★★' },
  { id: 'slingshot', name: '5GX彈弓椅體驗', time: '14:00 - 16:00', duration: '2小時', type: '活動', costTotal: 1050, costPerPerson: 262.5, notes: 'Beachwalk附近，5-10分鐘Grab車程，反向彈弓至35m', advice: '便捷省時，刺激度★★★★', excitement: '★★★★' },
  { id: 'jimbaran', name: '金巴蘭海灘水上活動', time: '12:00 - 18:00', duration: '6小時', type: '活動', costTotal: 2000, costPerPerson: 500, notes: '包車去金巴蘭(距離遠)，可體驗拖曳傘/水上摩托/浮潛', advice: '相對輕鬆，景色優美', excitement: '★★★' }
];

// Flexible options for Day 5
const day5Options = [
  { id: 'ubud', name: '烏布半日遊', time: '13:30 - 15:00', duration: '1.5小時', type: '活動', costTotal: 1000, costPerPerson: 250, notes: '包車往返烏布(1小時車程)，參觀梯田/民藝市集', advice: '文化體驗', excitement: '★★' },
  { id: 'spa', name: '景點+傳統SPA', time: '13:30 - 16:30', duration: '3小時', type: '活動', costTotal: 1500, costPerPerson: 375, notes: '聖泉寺+傳統SPA(2小時)', advice: '療癒放鬆', excitement: '★★' },
  { id: 'shopping', name: '購物+休閒', time: '13:30 - 16:30', duration: '3小時', type: '活動', costTotal: 500, costPerPerson: 125, notes: 'Beachwalk購物中心shopping+咖啡廳', advice: '購買伴手禮', excitement: '★★' }
];

// State management
let selectedDay4Option = 'slingshot';
let selectedDay5Option = 'shopping';

// Initialize the app
function init() {
  renderDay1();
  renderDay2();
  renderDay3();
  renderDay4();
  renderDay5();
  renderDay6();
  updateTotalCost();
}

function getTypeTag(type) {
  const typeMap = {
    '飛行': 'flight',
    '交通': 'transport',
    '行政': 'admin',
    '住宿': 'accommodation',
    '活動': 'activity',
    '餐飲': 'food',
    '休息': 'rest',
    '準備': 'prepare',
    '盥洗': 'wash',
    '放鬆': 'relax',
    '娛樂/放鬆': 'relax',
    '餐飲+景點': 'food',
    '盥洗+餐飲': 'food'
  };
  return typeMap[type] || 'activity';
}

function renderActivity(activity, index) {
  return `
    <div class="activity" onclick="showActivityDetail(${JSON.stringify(activity).replace(/"/g, '&quot;')})">
      <div class="activity-header">
        <div>
          <div class="activity-time">${activity.time}</div>
          <div class="activity-title">${activity.activity}</div>
        </div>
      </div>
      <div class="activity-meta">
        <span class="tag tag-${getTypeTag(activity.type)}">${activity.type}</span>
        ${activity.excitement ? `<span class="tag" style="background: var(--color-bg-2); color: var(--color-warning);">${activity.excitement}</span>` : ''}
      </div>
      ${activity.costTotal > 0 ? `
        <div class="activity-cost">
          <div class="cost-detail">每人：<strong>NT$ ${activity.costPerPerson.toLocaleString()}</strong></div>
          <div class="cost-detail">四人：<strong>NT$ ${activity.costTotal.toLocaleString()}</strong></div>
        </div>
      ` : ''}
      <div class="activity-notes">${activity.notes}</div>
      ${activity.advice ? `<div class="activity-advice">💡 ${activity.advice}</div>` : ''}
    </div>
  `;
}

function renderDay1() {
  const timeline = document.getElementById('day1-timeline');
  timeline.innerHTML = activities.day1.map((act, i) => renderActivity(act, i)).join('');
}

function renderDay2() {
  const timeline = document.getElementById('day2-timeline');
  timeline.innerHTML = activities.day2.map((act, i) => renderActivity(act, i)).join('');
}

function renderDay3() {
  const timeline = document.getElementById('day3-timeline');
  timeline.innerHTML = activities.day3.map((act, i) => renderActivity(act, i)).join('');
}

function renderDay4() {
  const timeline = document.getElementById('day4-timeline');
  const fixedActivities = activities.day4.filter((_, i) => i < 5 || i >= 5);
  const selectedOption = day4Options.find(opt => opt.id === selectedDay4Option);
  
  let html = '';
  
  // Render first 5 activities
  for (let i = 0; i < 5; i++) {
    html += renderActivity(fixedActivities[i], i);
  }
  
  // Render flexible option selector
  html += `
    <div class="flexible-options">
      <div class="flexible-options-title">🔄 選擇下午活動 (可彈性更換)</div>
      <div class="option-buttons">
        ${day4Options.map(opt => `
          <button class="option-btn ${opt.id === selectedDay4Option ? 'selected' : ''}" 
                  onclick="selectDay4Option('${opt.id}')">
            ${opt.name} - NT$ ${opt.costPerPerson}
          </button>
        `).join('')}
      </div>
      <div style="margin-top: 16px;">
        ${renderActivity(selectedOption, 5)}
      </div>
    </div>
  `;
  
  // Render remaining activities
  for (let i = 5; i < fixedActivities.length; i++) {
    html += renderActivity(fixedActivities[i], i + 1);
  }
  
  timeline.innerHTML = html;
}

function renderDay5() {
  const timeline = document.getElementById('day5-timeline');
  const fixedActivities = activities.day5.filter((_, i) => i < 6 || i >= 6);
  const selectedOption = day5Options.find(opt => opt.id === selectedDay5Option);
  
  let html = '';
  
  // Render first 6 activities
  for (let i = 0; i < 6; i++) {
    html += renderActivity(fixedActivities[i], i);
  }
  
  // Render flexible option selector
  html += `
    <div class="flexible-options">
      <div class="flexible-options-title">🔄 選擇下午活動 (可彈性更換)</div>
      <div class="option-buttons">
        ${day5Options.map(opt => `
          <button class="option-btn ${opt.id === selectedDay5Option ? 'selected' : ''}" 
                  onclick="selectDay5Option('${opt.id}')">
            ${opt.name} - NT$ ${opt.costPerPerson}
          </button>
        `).join('')}
      </div>
      <div style="margin-top: 16px;">
        ${renderActivity(selectedOption, 6)}
      </div>
    </div>
  `;
  
  // Render remaining activities
  for (let i = 6; i < fixedActivities.length; i++) {
    html += renderActivity(fixedActivities[i], i + 1);
  }
  
  timeline.innerHTML = html;
}

function renderDay6() {
  const timeline = document.getElementById('day6-timeline');
  timeline.innerHTML = activities.day6.map((act, i) => renderActivity(act, i)).join('');
}

function selectDay4Option(optionId) {
  selectedDay4Option = optionId;
  renderDay4();
  updateDay4Cost();
  updateTotalCost();
}

function selectDay5Option(optionId) {
  selectedDay5Option = optionId;
  renderDay5();
  updateDay5Cost();
  updateTotalCost();
}

function updateDay4Cost() {
  const selectedOption = day4Options.find(opt => opt.id === selectedDay4Option);
  const baseCost = activities.day4.reduce((sum, act) => sum + act.costPerPerson, 0);
  const totalPerPerson = baseCost + selectedOption.costPerPerson;
  const totalForFour = totalPerPerson * 4;
  
  document.getElementById('day4-cost').textContent = totalPerPerson.toLocaleString();
  document.getElementById('day4-cost-total').textContent = totalForFour.toLocaleString();
}

function updateDay5Cost() {
  const selectedOption = day5Options.find(opt => opt.id === selectedDay5Option);
  const baseCost = activities.day5.reduce((sum, act) => sum + act.costPerPerson, 0);
  const totalPerPerson = baseCost + selectedOption.costPerPerson;
  const totalForFour = totalPerPerson * 4;
  
  document.getElementById('day5-cost').textContent = totalPerPerson.toLocaleString();
  document.getElementById('day5-cost-total').textContent = totalForFour.toLocaleString();
}

function updateTotalCost() {
  let totalPerPerson = 0;
  
  // Sum all fixed costs
  Object.keys(activities).forEach(day => {
    activities[day].forEach(act => {
      totalPerPerson += act.costPerPerson;
    });
  });
  
  // Add flexible options
  const day4Option = day4Options.find(opt => opt.id === selectedDay4Option);
  const day5Option = day5Options.find(opt => opt.id === selectedDay5Option);
  
  totalPerPerson += day4Option.costPerPerson + day5Option.costPerPerson;
  
  const totalForFour = totalPerPerson * 4;
  const dailyAverage = totalPerPerson / 6;
  
  document.getElementById('costPerPerson').textContent = `NT$ ${Math.round(totalPerPerson).toLocaleString()}`;
  document.getElementById('costTotal').textContent = `NT$ ${Math.round(totalForFour).toLocaleString()}`;
  document.getElementById('costDaily').textContent = `NT$ ${Math.round(dailyAverage).toLocaleString()}`;
}

function showActivityDetail(activity) {
  const modal = document.getElementById('activityModal');
  document.getElementById('modalTitle').textContent = activity.activity;
  document.getElementById('modalTime').textContent = `${activity.time} (${activity.duration})`;
  document.getElementById('modalType').textContent = activity.type;
  document.getElementById('modalCost').textContent = activity.costTotal > 0 
    ? `每人 NT$ ${activity.costPerPerson.toLocaleString()} / 四人 NT$ ${activity.costTotal.toLocaleString()}`
    : '無額外費用';
  document.getElementById('modalNotes').textContent = activity.notes;
  document.getElementById('modalAdvice').textContent = activity.advice || '無特別建議';
  
  if (activity.excitement) {
    document.getElementById('modalExcitementSection').style.display = 'block';
    document.getElementById('modalExcitement').textContent = activity.excitement;
  } else {
    document.getElementById('modalExcitementSection').style.display = 'none';
  }
  
  modal.classList.add('active');
}

function closeModal() {
  document.getElementById('activityModal').classList.remove('active');
}

function switchView(viewName) {
  // Update buttons
  document.querySelectorAll('.toolbar .btn-secondary').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  // Update views
  document.getElementById('itineraryView').classList.remove('active');
  document.getElementById('budgetView').classList.remove('active');
  
  if (viewName === 'itinerary') {
    document.getElementById('itineraryView').classList.add('active');
  } else if (viewName === 'budget') {
    document.getElementById('budgetView').classList.add('active');
  }
}

// Close modal when clicking outside
document.getElementById('activityModal').addEventListener('click', function(e) {
  if (e.target === this) {
    closeModal();
  }
});

// Initialize on load
init();