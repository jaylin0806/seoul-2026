/* 首爾 2026 行程資料。修改行程只要動這個檔。
   name_ko = 韓文正式店名（可一鍵複製給導航/司機）。
   ⚠ 標記處＝實際位置與原行程區域假設不符，見 note。 */
const TRIP = {
  trip: {
    title: "2026 首爾 6 日",
    dateRange: "2026.08.15 – 08.20",
    airline: "德威航空",
    flights: [
      { date: "8/15 六", route: "KHH → ICN", time: "16:10–20:00" },
      { date: "8/20 四", route: "ICN → KHH", time: "13:05–15:10" }
    ],
    hotel: {
      name_zh: "Hotel JAK Insadong by Aank",
      name_ko: null,
      station: "安國站（3 號線）",
      note: "到弘大 30 分 / 明洞 15 分 / 聖水 30 分",
      naver_url: null
    }
  },

  days: [
    {
      day: 1, date: "8/15", weekday: "六", label: "抵達",
      items: [
        { time: "20:00", type: "transit", name_zh: "抵達仁川機場", stay: "2h" },
        { time: "22:00", type: "transit", name_zh: "AREX 機場快線 T1→首爾站，轉地鐵 首爾站→安國站（4→3 線）", stay: "60＋15 分",
          note: "班次 21:03–21:46、21:58–22:41、22:48–23:31",
          link: { label: "AREX 車票", url: "https://www.klook.com/zh-TW/activity/1163-airport-to-seoul-city-center-arex-train-incheon/" } },
        { time: "宵夜", type: "food", name_zh: "橋村炸雞", name_ko: "교촌치킨 안국점", hours: "11:30–00:00", transit: "走路 15 分" },
        { time: "住宿", type: "stay", name_zh: "Hotel JAK Insadong", name_ko: null }
      ]
    },
    {
      day: 2, date: "8/16", weekday: "日", label: "聖水・新堂",
      items: [
        { time: "早餐", type: "food", name_zh: "Artist bakery", name_ko: "아티스트베이커리 안국", hours: "07:30–20:00", transit: "走路 5 分" },
        { time: "上午", type: "spot", name_zh: "星空圖書館 Starfield Library", name_ko: "별마당 도서관", hours: "10:30–22:00", transit: "地鐵 45 分・三成站 COEX" },
        { time: "午餐", type: "food", name_zh: "麵首爾", name_ko: "면서울", hours: "11:00–15:00 / 16:00–22:00",
          note: "⚠ 麵首爾實際在江南 압구정로데오（선릉로 805），非聖水。附近咖啡 ALO＝알로 도산 플래그십（Alo Yoga 旗艦店附設咖啡，도산공원/신사동；地址各來源不一，Naver 以店名搜尋為準）" },
        { time: "下午", type: "spot", name_zh: "Rafre fruit", name_ko: "라프레플루트 성수", hours: "13:00–19:30", transit: "地鐵 20 分・首爾林站" },
        { time: "下午", type: "spot", name_zh: "聖水逛街", name_ko: null },
        { time: "晚餐", type: "food", name_zh: "白松（韓牛）", name_ko: "백송", hours: "11:00–00:00", transit: "地鐵 20 分・新堂站 8 號出口" },
        { time: "晚上", type: "spot", name_zh: "汗蒸幕 SPAREX（東大門）", name_ko: "스파렉스", transit: "走路 11 分", note: "東大門歷史文化公園站對面 Good Morning City B3" },
        { time: "住宿", type: "stay", name_zh: "Hotel JAK Insadong", name_ko: null }
      ]
    },
    {
      day: 3, date: "8/17", weekday: "一", label: "樂天世界",
      items: [
        { time: "早餐", type: "food", name_zh: "London bagel（London Bagel Museum）", name_ko: "런던베이글뮤지엄 안국점", hours: "07:00–18:00", transit: "走路 15 分" },
        { time: "上午", type: "transit", name_zh: "地鐵 2 / 8 線 → 蠶室站", stay: "地鐵 50 分", note: "9:00 前抵達地下入口排隊" },
        { time: "整天", type: "spot", name_zh: "樂天世界 Lotte World", name_ko: "롯데월드 어드벤처",
          note: "室外：亞特蘭提斯、彗星特快車、自由落體、新高空鞦韆｜室內：法國大革命過山車、辛巴達的冒險、法老的憤怒、激流勇進。建議 Magic Pass 3（亞特蘭提斯／彗星特快車／激流泛舟／法國大革命 擇 3）",
          link: { label: "樂天世界門票", url: "https://www.klook.com/zh-TW/activity/251-lotte-world-seoul/" } },
        { time: "晚餐", type: "food", name_zh: "山清（烤肉）", name_ko: "산청숯불가든", hours: "11:30–23:00", transit: "地鐵 35 分・乙支路 3 街 11 號出口" },
        { time: "住宿", type: "stay", name_zh: "Hotel JAK Insadong", name_ko: null }
      ]
    },
    {
      day: 4, date: "8/18", weekday: "二", label: "明洞・南山",
      flexNote: "如晚上會下雨，就跟 DAY5 弘大行程對調",
      items: [
        { time: "09:30", type: "spot", name_zh: "廣藏市場", name_ko: "광장시장", transit: "地鐵 15 分", note: "回住宿放棉被" },
        { time: "午餐", type: "food", name_zh: "無垢屋（蔘雞湯）", name_ko: "무구옥", hours: "11:30–21:00（休 15:00–17:30）", transit: "走 10 分・安國" },
        { time: "下午", type: "spot", name_zh: "明洞逛街（新世界 / 樂天百貨超市，10:30–）", name_ko: null, transit: "地鐵 20 分" },
        { time: "晚餐", type: "food", name_zh: "烏達里家醬蟹 or 雪濃湯", name_ko: "오다리집", naver_url: "https://map.naver.com/p/search/%EC%98%A4%EB%8B%A4%EB%A6%AC%EC%A7%91",
          note: "醬蟹＝오다리집（明洞 1 號店）｜另一選項 雪濃湯＝신선설농탕 명동점" },
        { time: "19:00", type: "spot", name_zh: "南山纜車＋南山塔（N首爾塔）", name_ko: "N서울타워", hours: "纜車 10:00–23:00",
          note: "明洞站 5 號出口 → 會賢十字路口左轉上坡 → 南山電梯（免費）→ 纜車（單程 12,000 / 來回 15,000 韓元）→ 首爾塔。纜車搭乘處在 중구 소파로 83，與塔本體略有距離",
          link: { label: "南山塔門票", url: "https://www.klook.com/zh-TW/activity/412-n-seoul-tower-seoul/" } },
        { time: "宵夜", type: "food", name_zh: "孔陵一隻雞 or 明洞一隻雞", name_ko: "진옥화할매원조닭한마리",
          note: "⚠ 「明洞一隻雞」＝陳玉華奶奶原祖一隻雞，實際在東大門 닭한마리골목（종로40가길18），非明洞｜孔陵本店（닭한마리 공릉본점）在蘆原區，距離很遠" },
        { time: "住宿", type: "stay", name_zh: "Hotel JAK Insadong", name_ko: null }
      ]
    },
    {
      day: 5, date: "8/19", weekday: "三", label: "弘大",
      items: [
        { time: "早餐", type: "food", name_zh: "Cafe Onion 安國店", name_ko: "어니언 안국", hours: "07:00–22:00", transit: "走 10 分・安國站 3 號出口" },
        { time: "上午", type: "spot", name_zh: "弘大逛街（或 新世界 / 樂天百貨超市）", name_ko: null, transit: "地鐵 25 分" },
        { time: "午餐", type: "food", name_zh: "風川鰻魚", name_ko: "풍천장어", hours: "11:30–15:30", transit: "地鐵 25 分・弘大/延南",
          note: "同名鰻魚店多，此為弘大/延南分店（동교로27길39），出發前建議再確認" },
        { time: "下午", type: "spot", name_zh: "弘大逛街", name_ko: null },
        { time: "晚餐", type: "food", name_zh: "馬鈴薯排骨湯", name_ko: null, naver_url: "https://map.naver.com/p/search/%EA%B0%90%EC%9E%90%ED%83%95",
          note: "待定，尚無指定店家（감자탕＝馬鈴薯排骨湯通稱）。Naver 已設為搜尋 감자탕" },
        { time: "宵夜", type: "food", name_zh: "豬腳小姐（或 橋村 / BHC / puradek 炸雞、漢江公園吃泡麵）", name_ko: null, naver_url: "https://map.naver.com/p/search/%EC%A1%B1%EB%B0%9C%EC%95%84%EA%B0%80%EC%94%A8", hours: "豬腳小姐 12:30–00:00",
          note: "豬腳小姐 韓文 족발아가씨（有明洞/弘大分店，未查到官方地址，請於 Naver 核對）" },
        { time: "住宿", type: "stay", name_zh: "Hotel JAK Insadong", name_ko: null }
      ]
    },
    {
      day: 6, date: "8/20", weekday: "四", label: "回程",
      items: [
        { time: "早餐", type: "food", name_zh: "喜歡的那間再回訪", name_ko: null },
        { time: "08:30", type: "transit", name_zh: "安國站 → 首爾站", stay: "15 分" },
        { time: "08:55", type: "transit", name_zh: "AREX 機場快線 首爾站 → T1", stay: "45 分", note: "班次 08:06–08:49、08:55–09:38、09:45–10:28" },
        { time: "13:05", type: "transit", name_zh: "ICN → KHH 班機 13:05–15:10" }
      ]
    }
  ],

  foodlist: [
    { category: "韓牛", items: [
      { name_zh: "白松", name_ko: "백송", hours: "11:00–00:00", assignedDay: 2, note: "新堂站 8 號出口" },
      { name_zh: "弘大一片里脊", name_ko: "일편등심", note: "弘大本店・韓牛專門" }
    ]},
    { category: "烤肉", items: [
      { name_zh: "Ppyeotanjip", name_ko: "뼈탄집", note: "西村本店（另有乙支路等分店）" },
      { name_zh: "金豬食堂", name_ko: "금돼지식당", note: "中區 다산로（약수/新堂側），非龍山" },
      { name_zh: "山清", name_ko: "산청숯불가든", assignedDay: 3, note: "乙支路 3 街本店" }
    ]},
    { category: "鰻魚", items: [
      { name_zh: "風川鰻魚", name_ko: "풍천장어", hours: "11:00–22:00", note: "弘大/延南（同名店多，再確認）", assignedDay: 5 }
    ]},
    { category: "蔘雞湯", items: [
      { name_zh: "無垢屋", name_ko: "무구옥", hours: "11:30–21:00（休 15:00–17:30）", assignedDay: 4, note: "安國店" },
      { name_zh: "土俗村", name_ko: "토속촌", note: "景福宮站 2 號出口" }
    ]},
    { category: "一隻雞", items: [
      { name_zh: "孔陵", name_ko: "닭한마리 공릉본점", assignedDay: 4, note: "⚠ 蘆原區，距市中心遠" },
      { name_zh: "明洞一隻雞", name_ko: "진옥화할매원조닭한마리", assignedDay: 4, note: "⚠ 實際在東大門 닭한마리골목，非明洞" }
    ]},
    { category: "麵食", items: [
      { name_zh: "麵首爾", name_ko: "면서울", assignedDay: 2, note: "⚠ 實際在江南 압구정로데오，非聖水" }
    ]},
    { category: "豬腳", items: [
      { name_zh: "元祖豬腳", name_ko: "평안도족발집", note: "獎忠洞豬腳街元祖" },
      { name_zh: "豬腳小姐", name_ko: null, naver_url: "https://map.naver.com/p/search/%EC%A1%B1%EB%B0%9C%EC%95%84%EA%B0%80%EC%94%A8", hours: "12:30–00:00", assignedDay: 5, note: "족발아가씨（未查到官方地址）" }
    ]},
    { category: "豬肉湯飯", items: [
      { name_zh: "豚壽百", name_ko: "돈수백", note: "弘大入口站 8 號出口" }
    ]},
    { category: "燉排骨", items: [
      { name_zh: "馬鈴薯排骨湯", name_ko: null, naver_url: "https://map.naver.com/p/search/%EA%B0%90%EC%9E%90%ED%83%95", assignedDay: 5, note: "感자탕，尚無指定店家" },
      { name_zh: "新村奶油燉排骨", name_ko: "소신이쏘", note: "新村站・招牌 크림소갈비찜" }
    ]},
    { category: "甜點", items: [
      { name_zh: "雪冰 Sulbing", name_ko: "설빙", note: "連鎖，示範為仁寺洞店" }
    ]},
    { category: "汗蒸幕", items: [
      { name_zh: "東大門 SPAREX", name_ko: "스파렉스", assignedDay: 2, note: "Good Morning City B3" },
      { name_zh: "弘大汗蒸幕", name_ko: null, note: "未指定店家" }
    ]},
    { category: "市場", items: [
      { name_zh: "南大門市場", name_ko: "남대문시장" },
      { name_zh: "廣藏市場", name_ko: "광장시장", assignedDay: 4 }
    ]}
  ]
};

/* 實用資訊分頁內容 */
const INFO = {
  transit: [
    { title: "AREX 機場快線", lines: [
      "去程 T1→首爾站：直達約 45 分 / 一般約 60 分",
      "班次(去) 21:03、21:58、22:48",
      "回程 首爾站→T1 班次：08:06、08:55、09:45",
      "首爾站→安國站：4 號線轉 3 號線，約 15 分"
    ]},
    { title: "地鐵要點", lines: [
      "買 T-money 卡，便利商店可儲值",
      "安國站(3線) = 住宿基地",
      "蠶室站(2/8線) = 樂天世界",
      "乙支路3街 = 山清 / 三成站 = 星空圖書館"
    ]},
    { title: "南山塔上山", lines: [
      "明洞站 5 號出口 → 會賢十字路口左轉上坡",
      "南山電梯（免費）→ 纜車 單程 12,000 / 來回 15,000 韓元"
    ]}
  ],
  phrases: [
    { zh: "你好", ko: "안녕하세요", ro: "annyeonghaseyo" },
    { zh: "謝謝", ko: "감사합니다", ro: "gamsahamnida" },
    { zh: "多少錢？", ko: "얼마예요?", ro: "eolmayeyo?" },
    { zh: "請給我這個", ko: "이거 주세요", ro: "igeo juseyo" },
    { zh: "結帳", ko: "계산해 주세요", ro: "gyesanhae juseyo" },
    { zh: "不會辣的", ko: "안 맵게 해주세요", ro: "an maepge haejuseyo" },
    { zh: "廁所在哪？", ko: "화장실 어디예요?", ro: "hwajangsil eodiyeyo?" },
    { zh: "兩位", ko: "두 명이요", ro: "du myeong-iyo" },
    { zh: "可以刷卡嗎？", ko: "카드 되나요?", ro: "kadeu doenayo?" },
    { zh: "請幫我拍照", ko: "사진 찍어 주세요", ro: "sajin jjigeo juseyo" }
  ],
  tips: [
    { title: "退稅", body: "單店滿 30,000 韓元可退稅；機場或市區退稅機，帶護照。" },
    { title: "上網", body: "建議機場領 SIM / eSIM 或 WiFi 分享器；多數餐廳咖啡有免費 WiFi。" },
    { title: "小費", body: "韓國不收小費。" },
    { title: "營業時間", body: "熱門餐廳常有 break time（14–17 時），出發前對一下卡片上的營業時間。" }
  ],
  defaultRate: 0.0245  // 1 KRW ≈ 0.0245 TWD，出發前更新
};
