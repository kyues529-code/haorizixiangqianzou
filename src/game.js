
"use strict";

const firstRoute = [
  {
    "index": 0,
    "type": "start_finish",
    "label": "家",
    "edge": "top",
    "slot": 1
  },
  {
    "index": 1,
    "type": "chance",
    "label": "机会",
    "edge": "top",
    "slot": 2
  },
  {
    "index": 2,
    "type": "event",
    "label": "事件",
    "edge": "top",
    "slot": 3
  },
  {
    "index": 3,
    "type": "home",
    "label": "家",
    "edge": "top",
    "slot": 4
  },
  {
    "index": 4,
    "type": "chance",
    "label": "机会",
    "edge": "top",
    "slot": 5
  },
  {
    "index": 5,
    "type": "event",
    "label": "事件",
    "edge": "right",
    "slot": 1
  },
  {
    "index": 6,
    "type": "shop",
    "label": "商店",
    "edge": "right",
    "slot": 2
  },
  {
    "index": 7,
    "type": "chance",
    "label": "机会",
    "edge": "bottom",
    "slot": 4
  },
  {
    "index": 8,
    "type": "event",
    "label": "事件",
    "edge": "bottom",
    "slot": 3
  },
  {
    "index": 9,
    "type": "home",
    "label": "家",
    "edge": "bottom",
    "slot": 2
  },
  {
    "index": 10,
    "type": "chance",
    "label": "机会",
    "edge": "bottom",
    "slot": 1
  },
  {
    "index": 11,
    "type": "event",
    "label": "事件",
    "edge": "left",
    "slot": 2
  },
  {
    "index": 12,
    "type": "shop",
    "label": "商店",
    "edge": "left",
    "slot": 1
  }
];

const secondTileTypes = [
  "start_finish", "chance", "chance", "chance", "event", "chance", "shop",
  "chance", "home", "chance", "event", "chance", "shop",
];
const thirdTileTypes = [
  "start_finish", "chance", "event", "chance", "event", "chance", "shop",
  "home", "chance", "event", "chance", "chance", "shop",
];
const tileLabels = { start_finish: "家", chance: "机会", event: "事件", home: "家", shop: "商店" };

function routeWithTypes(types) {
  return firstRoute.map((tile, index) => {
    const type = types[index];
    return { ...tile, type, label: tileLabels[type] };
  });
}

const routes = [firstRoute, routeWithTypes(secondTileTypes), routeWithTypes(thirdTileTypes)];

const storyCards = [
  {
    1: { kind: "chance", reward: 45, lines: [
      "厂里发了工资。秀兰把钱倒在客厅桌上，菜钱放一边，水电钱放一边，剩下的拿张纸包起来。",
      "建平刚伸手去够那摞菜钱，秀兰就把纸包推到他面前。",
      "“你数这包。这才是买电视的。”",
    ] },
    2: { kind: "event", lines: [
      "楼下响了三声自行车铃。秀兰放下手里的活，从门后拿了菜篮。陈屿往窗外看了一眼，老刘正一脚撑着地，坐在自行车上等。",
      "建平问：“老刘又约你买菜啊？”",
      "“嗯，他每回都按三下。”秀兰低头换鞋，“再按就是催我了。”",
      "楼下果然又响了一声。秀兰朝窗外喊：“来啦，鞋还没穿好呢！”说完提着菜篮下了楼。",
    ] },
    4: { kind: "chance", reward: 5, lines: [
      "建平把攒了几个月的旧报纸捆好，拎到回收站。收报纸的人刚要上秤，建平瞥见最上头那张，赶紧伸手按住。",
      "“等会儿，这张我还得留着。”",
      "他解开绳子，把那张登着电视节目单的报纸抽了出来。对方等他重新扎好绳子，称了重，把零钱递给他。",
      "建平把钱揣进口袋，又低头看了眼报纸，目光锁定在“8月7日中国与美国女排决赛二度会面”这条新闻上。",
    ] },
    5: { kind: "event", lines: [
      "建平路过百货商店，又在橱窗前停了下来。营业员一抬头看见他，隔着玻璃指了指最边上那台电视。建平笑了，冲他点点头。",
      "回家一进门，建平就把这事说给秀兰听：“我还没往那边看呢，人家先给我指上了。”",
      "秀兰问：“还是上回那台？”",
      "“就那台。”建平把外套挂好，“我都没跟他说过，他倒记住了。”",
    ] },
    7: { kind: "chance", reward: 25, lines: [
      "车间那批活按时交了，发了一笔奖金。建平下班回来，往桌上拍了个信封：“猜猜今天发了什么？”",
      "秀兰正盯着新买的电视。屏幕刚才还有个人影，这会儿只剩一片雪花。她看了眼信封，笑着说：“发奖金了？挺好。你先把旋钮往回拧一点，刚才还看得见人呢。”",
      "建平蹲到电视跟前，慢慢往回拧。画面一出来，秀兰就喊：“行了，手别动！”这才伸手去拿桌上的信封。",
    ] },
    8: { kind: "event", lines: [
      "邻居拿着洗好的合影上楼，往客厅桌上一放，大家就凑过来找自己。有人说自己闭了眼，有人指着后排露出来的半张脸问：“这是老刘吧？”",
      "小满挨着桌边看了半天，突然指着照片最下面：“这儿还有我呢！”",
      "“哪儿呢？我怎么就看见两只鞋？”",
      "“那就是我的鞋。”小满把左脚往前一伸，“你看，鞋头上这几针，是我妈给缝的。”",
      "几个人低头看了看她的鞋，又凑过去看照片。还真是她。",
    ] },
    10: { kind: "chance", reward: 2, lines: [
      "下班时，建平看见工友推着自行车从车棚出来，后轮已经瘪了。",
      "两人又把车推回棚里。建平找来一盆水，把内胎按进去，指给他看：“瞧，就这儿冒泡。”",
      "补完打足气，工友往建平手里塞了点零钱：“胶和补胎片都是你的，这个你收着。”",
      "他骑出去没两米，又捏着刹车回头：“明儿让我跟你学学。上回瘪了，我推了半条街才找到修车的。”",
    ] },
    11: { kind: "event", lines: [
      "小满写了张纸条：“8月8日，三楼看球，板凳自己带。”她把纸条贴在门外，就跑下楼叫人了。",
      "后来秀兰把门打开，纸条跟着门转进了屋里。从楼梯上来，只能看见敞着的门。建平出来看了一眼，回屋照着抄了一张，贴在门框上，字写得比小满的还大。",
      "小满回来，一上楼就看见了：“陈叔，你怎么也写了一张？”",
      "建平指指门背后：“你看看你那张现在在哪儿。”",
      "小满绕到门后，把自己的纸条揭下来，贴在建平那张底下：“那我这张贴低点儿。小孩上楼，先看见我的。”",
    ] },
  },
  {
    1: { kind: "chance", reward: 2750, lines: [
      "用服装厂下脚料拼成枕套摆地摊，一上午卖光。",
    ] },
    2: { kind: "chance", reward: 3000, lines: [
      "夜市一个做外贸尾单的摊主撤摊，把那个角落整租下来，接了几家小旅馆的固定桌布订单，前三个月，每个月都净赚二百多块，月月有进账。",
    ] },
    3: { kind: "chance", reward: 4000, lines: [
      "镇上新开的婚庆店订五十套“喜字拼花床罩”，熬三个通宵赶出来，老板当场加订了几百套。",
    ] },
    4: { kind: "event", lines: [
      "深夜，出租屋里只有缝纫机“突突突”的响声。",
      "巧云低头踩机子，海生蹲在旁边剪线头，忽然伸手把她的手从机针下拽回来。",
      "“小心一些！针差点扎进去。休息一会？”",
      "“就差一寸布，我还是想赶完。”",
      "海生没说话，把她的手指头挨个捏了一遍，确认没伤着，才闷声说：“明天我去买盏亮点的灯泡。”",
      "巧云抽回手，嘴角翘了一下：“灯泡钱从你零花钱里扣。”",
      "海生笑着说“嗯，那不然呢？”，手上剪线头的动作没停。",
    ] },
    5: { kind: "chance", reward: 7500, lines: [
      "婚庆店老板把喜字床罩拿到晋江市区床上用品批发商那里当样品，批发商找上门要每月五百套，赚钱比摆摊更稳了。",
    ] },
    7: { kind: "chance", reward: 3500, lines: [
      "电器行搞促销想送赠品，用库存碎布赶了五百条拼花围裙卖出去了。",
    ] },
    9: { kind: "chance", reward: 32000, lines: [
      "夜市摆摊时发现童装比成人衬衫走得快，把积压衬衫改成童装清货，两个月清掉一千多件。",
    ] },
    10: { kind: "event", lines: [
      "海生蹬三轮出门前，巧云往车把上挂了个塑料袋。",
      "“什么？”",
      "“馒头。你中午肯定不会停车买饭。”",
      "“嘿嘿，还是你懂我。你吃了没？”",
      "“我一会儿吃。走吧你！”",
      "海生从袋子里掰了半个馒头塞嘴里，含糊说“晚上别等我”，蹬车走了。",
      "巧云站在门口看他拐出巷子，才转身回去，桌上摆着半个留给自己的馒头。",
    ] },
    11: { kind: "chance", reward: 30000, lines: [
      "一家外贸公司清理库存布料，用八千块盘下一批纯棉针织布做成圆领T恤后，赶夜市热卖，两个月出手三千件。",
    ] },
  },
  {
    1: { kind: "chance", reward: 3000, lines: [
      "淘宝店主不会拍详情页，他周末接单，拍照、修图、排版一条龙，接了好几家。",
    ] },
    2: { kind: "event", lines: [
      "陈默出租屋 · 深夜",
      "陈默刚忙完，几个朋友过来串门。",
      "大刘拎着一袋东西进门，神秘兮兮地放在桌上。",
      "陈默：什么东西？",
      "大刘：生日礼物，给你改善生活的！",
      "陈默打开一看，是一包纸巾。",
      "陈默：你认真的？",
      "大刘：当然！你看你天天加班，吃泡面，流眼泪的时候总得有纸擦吧？",
      "小胖从旁边探出头。",
      "小胖：还有我的礼物！",
      "他掏出一双袜子。",
      "陈默：你们俩是商量好来给我凑生活用品的？",
      "老周：挺好，至少都是实用的。",
      "大家哈哈大笑。",
      "陈默把纸巾和袜子收起来，嘴上嫌弃，脸上却藏不住笑。",
    ] },
    3: { kind: "chance", reward: 4000, lines: [
      "论坛上接了好几个小活，干点爬虫什么的，帮卖家用脚本盯竞品价格，一单一千，一个月交付。",
    ] },
    4: { kind: "event", lines: [
      "陈默出租屋 · 晚上",
      "新冰箱刚买回来，陈默打开冰箱，发现里面除了自己的食物，还塞满了各种东西。",
      "一盒面膜、一袋饺子、几瓶饮料，还有一盒不知道谁放进去的剩菜。",
      "陈默：不是，我买的是冰箱，还是你们的储物柜？",
      "大刘理直气壮。",
      "大刘：我那箱面膜先寄存两天。",
      "小胖：我饺子也就放一晚上。",
      "阿May：饮料是我买的，大家都能喝。",
      "老周默默打开冷冻层，拿出一袋东西。",
      "老周：这袋饺子是谁的？都冻了一个月了。",
      "众人突然安静。",
      "小胖慢慢举手。",
      "小胖：我的……我本来打算等发财了再吃。",
      "陈默：那你这饺子比我存款还耐放。",
      "大家笑成一团。",
      "陈默拿出锅，开始烧水。",
      "陈默：行了，今天都别走了，把这些库存清一清。",
    ] },
    5: { kind: "chance", reward: 8000, lines: [
      "几家小公司要官网，域名、服务器、页面他一个人包了，一个一口价两千，这几个月陆陆续续接了好几单。",
    ] },
    8: { kind: "chance", reward: 3400, lines: [
      "双11前夜电商缺客服，他打字快，接了夜班。",
    ] },
    9: { kind: "event", lines: [
      "陈默出租屋 · 深夜",
      "大家正坐在客厅聊天。",
      "陈默的手机突然响了，屏幕上显示：“房东”。",
      "陈默看了一眼，叹了口气。",
      "陈默：完了，估计又催房租了。",
      "他接起电话。",
      "房东（电话音）：小陈，这个月房租什么时候交啊？",
      "陈默还没来得及回答，大刘突然凑过来，对着手机喊：",
      "大刘：阿姨！我们正在努力让他发财，您再宽限两天！",
      "小胖也凑过来：",
      "小胖：对！他以后发达了，我们给您介绍租客！",
      "电话那头沉默两秒。",
      "房东（电话音）：你们几个少贫嘴，记得按时交就行。",
      "电话挂断。",
      "所有人笑成一团。",
      "陈默看着几个朋友，摇摇头。",
      "陈默：你们真是……比催债的还积极。",
      "老周：那当然，关键时刻不能让你一个人接电话。",
      "大家又笑了起来。",
      "镜头停留在陈默脸上，他低头笑着，眼里有一点感动。",
    ] },
    10: { kind: "chance", reward: 3200, lines: [
      "同一个月接了个外包，甲方说“就再改最后一次”，他改了十七次，对方很满意，还多给两百。",
    ] },
    11: { kind: "chance", reward: 4500, lines: [
      "快递网点还在手抄单号，他做了个打单小工具，还包一年售后。",
    ] },
  },
];

const config = {
  years: [1984, 1999, 2012],
  midLapYears: [null, 2005, 2018],
  startingBalances: [500, 8000, 18000],
  maxDiceFace: 6,
  stepDuration: 235,
  shops: [
    {
      6: [
        { id: "huanyu-tv", name: "环宇电视机", price: 440 },
      ],
      12: [
        { id: "chunlei-radio", name: "春雷牌收音机", price: 32 },
      ],
    },
    {
      6: [
        { id: "peony-tv", name: "牡丹彩电", price: 1080 },
        { id: "weili-washer", name: "威力洗衣机", price: 470 },
        { id: "ronshen-fridge", name: "容声冰箱", price: 1130 },
      ],
      12: [
        { id: "gree-ac", name: "格力空调", price: 2509 },
        { id: "bbk-dvd", name: "步步高 DVD家庭影院", price: 1798 },
        { id: "hisense-tv", name: "海信电视", price: 6699 },
        { id: "haier-french-fridge", name: "海尔法式对开门冰箱", price: 6999 },
      ],
    },
    {
      6: [
        { id: "tcl-fridge", name: "TCL冰箱", price: 2999 },
        { id: "little-swan-washer", name: "小天鹅洗衣机", price: 2499 },
      ],
      12: [
        { id: "midea-ac", name: "美的空调", price: 3599 },
        { id: "tcl-x5-tv", name: "TCL X5电视", price: 7999 },
      ],
    },
  ],
};

const iconFor = { start_finish: "home", chance: "chance", event: "event", home: "home", shop: "shop" };
const boardScroll = document.querySelector("#board-scroll");
const tiles = document.querySelector("#tiles");
const arrows = document.querySelector("#arrows");
const rollButton = document.querySelector("#roll");
const settingsOpen = document.querySelector("#settings-open");
const settingsDialog = document.querySelector("#audio-settings");
const sfxInput = document.querySelector("#sfx-volume");
const musicInput = document.querySelector("#music-volume");
const sfxValue = document.querySelector("#sfx-value");
const musicValue = document.querySelector("#music-value");
const backgroundMusic = document.querySelector("#background-music");
const coinsValue = document.querySelector("#coins");
const coinsBadge = document.querySelector(".badge-coins");
const status = document.querySelector("#status");
const panel = document.querySelector("#panel");
const panelBody = document.querySelector("#panel-content");
const panelActions = document.querySelector("#panel-actions");
const roomImage = document.querySelector("#room-image");
const retry = document.querySelector("#room-retry");
const storyDialog = document.querySelector("#story-dialog");
const storyTitle = document.querySelector("#story-title");
const storyBody = document.querySelector("#story-body");
const storyPage = document.querySelector("#story-page");
const storyMeasure = document.querySelector("#story-measure");
const storyIcon = document.querySelector("#story-icon");
const storyNext = storyDialog.querySelector(".story-next");
const storyPageCount = document.querySelector("#story-page-count");
const storyPageBack = document.querySelector("#story-page-back");
const storyPageForward = document.querySelector("#story-page-forward");
let storyView;
const shopDialog = document.querySelector("#shop-dialog");
const shopCoins = document.querySelector("#shop-coins");
const shopProgress = document.querySelector("#shop-progress");
const shopProducts = document.querySelector("#shop-products");
const shopClose = document.querySelector("#shop-close");
const shopSuccess = document.querySelector("#shop-success");
const shopConfetti = document.querySelector("#shop-confetti");
const shopError = document.querySelector("#shop-error");
const shopEntryHint = document.querySelector("#shop-entry-hint");
const adDialog = document.querySelector("#shop-ad");
const adTitle = document.querySelector("#shop-ad-title");
const adScreen = document.querySelector("#shop-ad-screen");
const adPlay = document.querySelector("#shop-ad-play");
const adExit = document.querySelector("#ad-exit");
const adProgress = document.querySelector("#shop-ad-progress");
const adStatus = document.querySelector("#shop-ad-status");
const homeVideoDialog = document.querySelector("#home-video");
let storyVideo = document.querySelector("#story-video-player");
const storyVideoPreloader = new SilentVideoPreloader(() => storyVideo.cloneNode(false));
const storyVideoStatus = document.querySelector("#story-video-status");
const storyVideoProgress = document.querySelector("#story-video-progress");
const storyCompletion = document.querySelector("#story-completion");
const storyRestart = document.querySelector("#story-restart");
const lapTransition = document.querySelector("#lap-transition");
const lapTransitionShade = document.querySelector("#lap-transition-shade");
const lapTransitionTitle = document.querySelector("#lap-transition-title");
const lapNumber = document.querySelector("#lap-number");
const yearNumber = document.querySelector("#year");
const exitRewind = document.querySelector("#exit-rewind");
const diceStage = document.querySelector("#dice-stage");
const diceCube = document.querySelector("#dice-cube");
const diceResult = document.querySelector("#dice-result");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const state = {
  index: 0,
  coins: config.startingBalances[0],
  lap: 0,
  year: config.years[0],
  landedOnChanceSinceShop: false,
  finished: false,
  moving: false,
  owned: new Set(),
  journal: config.years.map(() => []),
};
const tileNodes = [];
const lapHistory = config.years.map(() => ({ openingOwned: new Set(), complete: false }));
let rewind;
let shopVisit;
let activeAd;
let activeStoryVideo;
let openingPending = true;
let shopFeedbackTimer;
let shopEntryHintTimer;
let sfxVolume = 1;
let musicVolume = 0.24;
let pendingChanceReward = 0;
let audioContext;
let audioReady;

const soundLevels = {
  "roll": 0.55,
  "dice-result": 0.50,
  "pawn-land": 0.43,
  "click": 0.45,
  "chance-continue": 0.54,
  "purchase-complete": 0.64,
  "ad-watched": 0.55,
  "next-lap": 0.70,
  "page-turn": 0.62,
};
const soundBuffers = new Map();
const nextLapDuration = 3962;

function soundPath(name) {
  return "assets/sfx/" + name + (name === "next-lap" ? ".wav" : ".mp3");
}
const playingSounds = new Map();

function enableAudio() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context || sfxVolume === 0) return;
  try {
    audioContext ??= new Context();
    audioReady = audioContext.resume().then(() => true, () => false);
    for (const name of Object.keys(soundLevels)) {
      if (soundBuffers.has(name)) continue;
      const url = asset(soundPath(name));
      soundBuffers.set(name, fetch(url)
        .then(response => response.arrayBuffer())
        .then(bytes => audioContext.decodeAudioData(bytes))
        .catch(() => null));
    }
  } catch {
    // Media-element playback remains available when Web Audio cannot initialize.
  }
}

function stopCue(name) {
  const playback = playingSounds.get(name);
  if (!playback) return;
  playingSounds.delete(name);
  playback.stop?.();
}

async function playCue(name, trimEndMs = 0) {
  if (sfxVolume === 0) return;
  stopCue(name);
  const playback = {};
  playingSounds.set(name, playback);
  const current = () => sfxVolume > 0 && playingSounds.get(name) === playback;
  const cleanup = () => {
    if (playingSounds.get(name) === playback) playingSounds.delete(name);
  };
  const volume = soundLevels[name];
  const buffer = soundBuffers.get(name);
  try {
    if (buffer) {
      const [decoded, ready] = await Promise.all([buffer, audioReady]);
      if (!current()) return;
      if (decoded && ready) {
        const source = audioContext.createBufferSource();
        const gain = audioContext.createGain();
        source.buffer = decoded;
        playback.setVolume = () => { gain.gain.value = volume * sfxVolume; };
        playback.setVolume();
        source.connect(gain).connect(audioContext.destination);
        source.onended = cleanup;
        source.start();
        playback.stop = () => source.stop();
        if (trimEndMs > 0) {
          const stopAt = audioContext.currentTime
            + Math.max(0.02, decoded.duration - trimEndMs / 1000);
          gain.gain.setValueAtTime(gain.gain.value, Math.max(audioContext.currentTime, stopAt - 0.12));
          gain.gain.linearRampToValueAtTime(0.0001, stopAt);
          source.stop(stopAt + 0.02);
        }
        return;
      }
    }
    const audio = new Audio(asset(soundPath(name)));
    playback.setVolume = () => { audio.volume = volume * sfxVolume; };
    playback.setVolume();
    audio.onended = cleanup;
    playback.stop = () => audio.pause();
    await audio.play();
    if (trimEndMs > 0) {
      const scheduleTrim = () => {
        if (!Number.isFinite(audio.duration) || audio.duration * 1000 <= trimEndMs) return;
        setTimeout(() => {
          if (playingSounds.get(name) !== playback) return;
          audio.pause();
          cleanup();
        }, audio.duration * 1000 - trimEndMs);
      };
      if (Number.isFinite(audio.duration)) scheduleTrim();
      else audio.addEventListener("loadedmetadata", scheduleTrim, { once: true });
    }
  } catch {
    cleanup();
  }
}

function syncMusic() {
  backgroundMusic.volume = musicVolume * (lapTransition.open ? 0.38 : 1);
  if (musicVolume === 0 || openingPending || homeVideoDialog.open) {
    if (!backgroundMusic.paused) backgroundMusic.pause();
  } else if (backgroundMusic.paused) {
    backgroundMusic.play().catch(() => {});
  }
}

function setLapMusic() {
  backgroundMusic.pause();
  backgroundMusic.src = asset("assets/music/era-" + config.years[state.lap] + ".wav");
}

const embedded = {"assets/shop/huanyu-tv.png":"assets/shop/huanyu-tv.png","assets/shop/huanyu-tv-demo.mp4":"assets/shop/huanyu-tv-demo.mp4","assets/shop/chunlei-radio.png":"assets/shop/chunlei-radio.png","assets/shop/chunlei-radio-demo.mp4":"assets/shop/chunlei-radio-demo.mp4","assets/shop/tcl-fridge.png":"assets/shop/tcl-fridge.png","assets/shop/tcl-fridge-demo.mp4":"assets/shop/tcl-fridge-demo.mp4","assets/shop/little-swan-washer.png":"assets/shop/little-swan-washer.png","assets/shop/little-swan-washer-demo.mp4":"assets/shop/little-swan-washer-demo.mp4","assets/shop/midea-ac.png":"assets/shop/midea-ac.png","assets/shop/midea-ac-demo.mp4":"assets/shop/midea-ac-demo.mp4","assets/shop/tcl-x5-tv.png":"assets/shop/tcl-x5-tv.png","assets/shop/tcl-x5-tv-demo.mp4":"assets/shop/tcl-x5-tv-demo.mp4","assets/shop/peony-tv.png":"assets/shop/peony-tv.png","assets/shop/peony-tv-demo.mp4":"assets/shop/peony-tv-demo.mp4","assets/shop/weili-washer.png":"assets/shop/weili-washer.png","assets/shop/weili-washer-demo.mp4":"assets/shop/weili-washer-demo.mp4","assets/shop/ronshen-fridge.png":"assets/shop/ronshen-fridge.png","assets/shop/ronshen-fridge-demo.mp4":"assets/shop/ronshen-fridge-demo.mp4","assets/shop/gree-ac.png":"assets/shop/gree-ac.png","assets/shop/gree-ac-demo.mp4":"assets/shop/gree-ac-demo.mp4","assets/shop/bbk-dvd.png":"assets/shop/bbk-dvd.png","assets/shop/bbk-dvd-demo.mp4":"assets/shop/bbk-dvd-demo.mp4","assets/shop/hisense-tv.png":"assets/shop/hisense-tv.png","assets/shop/hisense-tv-demo.mp4":"assets/shop/hisense-tv-demo.mp4","assets/shop/haier-french-fridge.png":"assets/shop/haier-french-fridge.png","assets/shop/haier-french-fridge-demo.mp4":"assets/shop/haier-french-fridge-demo.mp4","assets/music/era-1984.wav":"assets/music/era-1984.wav","assets/music/era-1999.wav":"assets/music/era-1999.wav","assets/music/era-2012.wav":"assets/music/era-2012.wav","assets/sfx/page-turn.mp3":"assets/sfx/page-turn.mp3","assets/sfx/next-lap.wav":"assets/sfx/next-lap.wav","assets/icons/arrow.png":"assets/icons/arrow.png","assets/icons/book.png":"assets/icons/book.png","assets/icons/calendar.png":"assets/icons/calendar.png","assets/icons/chance.png":"assets/icons/chance.png","assets/icons/coin.png":"assets/icons/coin.png","assets/icons/dice.png":"assets/icons/dice.png","assets/icons/event.png":"assets/icons/event.png","assets/icons/home.png":"assets/icons/home.png","assets/icons/lock.png":"assets/icons/lock.png","assets/icons/player-pawn.png":"assets/icons/player-pawn.png","assets/icons/shop.png":"assets/icons/shop.png","assets/icons/start-finish.png":"assets/icons/start-finish.png","assets/icons/tv.png":"assets/icons/tv.png","assets/sfx/ad-watched.mp3":"assets/sfx/ad-watched.mp3","assets/sfx/chance-continue.mp3":"assets/sfx/chance-continue.mp3","assets/sfx/click.mp3":"assets/sfx/click.mp3","assets/sfx/dice-result.mp3":"assets/sfx/dice-result.mp3","assets/sfx/pawn-land.mp3":"assets/sfx/pawn-land.mp3","assets/sfx/purchase-complete.mp3":"assets/sfx/purchase-complete.mp3","assets/sfx/roll.mp3":"assets/sfx/roll.mp3"};
const roomSources = [
  roomImage.getAttribute("src"),
  "assets/images/8649e01537c4cfd2.png",
  "assets/images/1189e9e16793cdcf.png",
];
const storyMediaRoot = "assets/video/story/";
const openingVideo = "assets/video/cb3f0fc7027cd00a.mp4";
const homeVideos = [
  { opening: "第一圈 “家”格/第1格.mp4", 3: "第一圈 “家”格/第4格.mp4", 9: "第一圈 “家”格/第10格.mp4", 0: "第一圈 “家”格/最后 重新回到第一格.mp4" },
  { opening: "第二圈 “家”格/第1个家格.mp4", 8: "第二圈 “家”格/第2个家格.mp4", 0: "第二圈 “家”格/重新回到第1个家格.mp4" },
  { opening: "第三圈 “家”格/1.mp4", 7: "第三圈 “家”格/2.mp4", 0: "第三圈 “家”格/重新回到第一格.mp4" },
];
const endingVideo = "三圈完全结束之后/大结尾.mp4";
const storyVideoSequence = [
  openingVideo,
  ...homeVideos.flatMap(lap => [
    storyMediaUrl(lap.opening),
    ...Object.keys(lap).filter(key => /^\d+$/.test(key) && key !== "0")
      .sort((a, b) => Number(a) - Number(b)).map(key => storyMediaUrl(lap[key])),
    storyMediaUrl(lap[0]),
  ]),
  storyMediaUrl(endingVideo),
];

function storyMediaUrl(path) {
  return (storyMediaRoot + path).split("/").map(encodeURIComponent).join("/");
}

function asset(path) {
  return embedded[path] ?? path;
}

function updateRoom() {
  const source = roomSources[state.lap];
  if (roomImage.getAttribute("src") !== source) roomImage.src = source;
}

function icon(name) {
  const image = new Image();
  image.src = asset("assets/icons/" + name + ".png");
  image.alt = "";
  return image;
}

const pawn = document.createElement("span");
pawn.className = "player-pawn";
pawn.setAttribute("aria-hidden", "true");
const pawnImage = icon("player-pawn");
pawnImage.addEventListener("error", () => { pawnImage.hidden = true; });
pawn.append(pawnImage);

function drawBoard() {
  updateRoom();
  tiles.replaceChildren();
  tileNodes.length = 0;
  const route = routes[state.lap];
  for (const edge of ["top", "right", "bottom", "left"]) {
    const track = document.createElement("ol");
    track.className = "edge-track " + edge + (edge === "left" || edge === "right" ? " side" : "");
    track.setAttribute("aria-label", { top: "上方", right: "右侧", bottom: "下方", left: "左侧" }[edge]);
    for (const tile of route.filter(item => item.edge === edge)) {
      const element = document.createElement("li");
      element.className = "tile";
      element.dataset.edge = tile.edge;
      element.dataset.type = tile.type;
      element.dataset.index = tile.index;
      element.style.setProperty("--slot", tile.slot);
      const label = document.createElement("span");
      label.textContent = tile.label;
      const arrow = document.createElement("span");
      arrow.className = "step-arrow";
      arrow.setAttribute("aria-hidden", "true");
      element.append(icon(iconFor[tile.type]), label);
      if (homeVideos[state.lap][tile.index]) {
        const hint = document.createElement("small");
        hint.className = "home-tile-hint";
        hint.textContent = "经过自动播放";
        const film = document.createElement("span");
        film.className = "home-film-corner";
        film.setAttribute("aria-hidden", "true");
        element.append(hint, film);
      }
      element.append(arrow);
      track.append(element);
      tileNodes[tile.index] = element;
    }
    tiles.append(track);
  }
  arrows.replaceChildren();
  for (const position of ["tl", "tr", "br", "bl"]) {
    const arrow = document.createElement("span");
    arrow.className = "step-arrow corner " + position;
    arrows.append(arrow);
  }
}

function announce(message) {
  status.textContent = message;
}

function record(message) {
  state.journal[state.lap].push(message);
}

function updateCoins() {
  coinsValue.textContent = state.coins;
}

function showChanceReward(amount, origin) {
  const badge = coinsBadge.getBoundingClientRect();
  const x = badge.left + badge.width / 2;
  const y = badge.top + badge.height / 2;
  const amountLabel = document.createElement("span");
  amountLabel.className = "chance-deposit";
  amountLabel.setAttribute("aria-hidden", "true");
  amountLabel.textContent = "+" + amount;
  coinsBadge.append(amountLabel);
  const flash = () => {
    if (!reducedMotion.matches && typeof amountLabel.animate === "function") {
      playMotion(amountLabel, [
        { opacity: 0, transform: "translateY(4px)" },
        { opacity: 1, transform: "translateY(0)", offset: 0.20 },
        { opacity: 1, transform: "translateY(-3px)", offset: 0.75 },
        { opacity: 0, transform: "translateY(-8px)" },
      ], { duration: 900 }).then(() => amountLabel.remove());
      playMotion(coinsValue, [{ scale: 1 }, { scale: 1.15 }, { scale: 1 }],
        { duration: 360, easing: "ease-out" });
    } else {
      setTimeout(() => amountLabel.remove(), 900);
    }
  };
  if (reducedMotion.matches || typeof amountLabel.animate !== "function") {
    flash();
    return;
  }
  amountLabel.hidden = true;
  const startX = origin.left + origin.width / 2;
  const startY = origin.top + origin.height / 2;
  const flights = [-20, 0, 20].map((offset, index) => {
    const coin = icon("coin");
    coin.className = "chance-flying-coin";
    coin.style.left = startX + offset + "px";
    coin.style.top = startY + "px";
    document.body.append(coin);
    const dx = x - startX - offset;
    const dy = y - startY;
    return playMotion(coin, [
      { transform: "translate(-50%, -50%) scale(.65)", opacity: 0.3 },
      { transform: "translate(calc(-50% + " + dx * .32 + "px), calc(-50% + " + (dy * .52 - 33) + "px)) scale(1.04)",
        opacity: 1, offset: 0.44 },
      { transform: "translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px)) scale(.28)", opacity: .25 },
    ], { duration: 500, delay: index * 60, easing: "cubic-bezier(.25,.45,.45,1)", fill: "backwards" })
      .then(() => coin.remove());
  });
  Promise.all(flights).then(() => {
    amountLabel.hidden = false;
    flash();
  });
}

function revealCurrent() {
  const current = tileNodes[state.index];
  for (const tile of tileNodes) {
    const selected = tile === current;
    tile.classList.toggle("current", selected);
    if (selected) tile.setAttribute("aria-current", "location");
    else tile.removeAttribute("aria-current");
  }
  if (boardScroll.scrollWidth <= boardScroll.clientWidth) return;
  const scroller = boardScroll.getBoundingClientRect();
  const tile = current.getBoundingClientRect();
  const center = tile.left + tile.width / 2 - scroller.left - scroller.width / 2;
  boardScroll.scrollTo({
    left: boardScroll.scrollLeft + center,
    behavior: reducedMotion.matches ? "instant" : "smooth",
  });
}

const diceFaces = [
  { number: 1, direction: "front", pips: [5], stop: [0, 0] },
  { number: 2, direction: "top", pips: [1, 9], stop: [-90, 0] },
  { number: 3, direction: "right", pips: [1, 5, 9], stop: [0, -90] },
  { number: 4, direction: "left", pips: [1, 3, 7, 9], stop: [0, 90] },
  { number: 5, direction: "bottom", pips: [1, 3, 5, 7, 9], stop: [90, 0] },
  { number: 6, direction: "back", pips: [1, 3, 4, 6, 7, 9], stop: [0, 180] },
];

function drawDice() {
  for (const face of diceFaces) {
    const element = document.createElement("span");
    element.className = "dice-face dice-face--" + face.direction;
    for (const slot of face.pips) {
      const pip = document.createElement("i");
      pip.style.gridArea = Math.ceil(slot / 3) + " / " + ((slot - 1) % 3 + 1);
      element.append(pip);
    }
    diceCube.append(element);
  }
}

function waitFor(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function playMotion(element, frames, options) {
  if (reducedMotion.matches || typeof element.animate !== "function") {
    return Promise.resolve();
  }
  return element.animate(frames, options).finished.catch(() => {});
}

function turn(x, y) {
  return "rotateX(" + x + "deg) rotateY(" + y + "deg)";
}

async function showDice(roll) {
  const duration = 1780; // 动画加长 0.5s，揭示结果随之推迟
  const [x, y] = diceFaces[roll - 1].stop;
  const facing = turn(x, y);
  diceStage.hidden = false;
  diceResult.textContent = "";
  diceCube.style.transform = facing;
  let cuePlayed = false;
  const revealCue = () => {
    if (cuePlayed) return;
    cuePlayed = true;
    // 尾部截短 734ms：可听的结束点提前约 0.5s，旋律与点数揭示的对齐保持不变。
    playCue("dice-result", 734);
  };
  const cueTimer = !reducedMotion.matches && typeof diceCube.animate === "function"
    ? setTimeout(revealCue, duration - 300)
    : undefined;
  try {
    await playMotion(diceCube, [
      { transform: turn(x - 1440, y - 1440) },
      { transform: facing },
    ], { duration, easing: "cubic-bezier(.12,.67,.17,1)" });
    revealCue();
    diceResult.textContent = "掷出 " + roll + " 点";
    announce(diceResult.textContent);
    await waitFor(600);
  } finally {
    clearTimeout(cueTimer);
    diceStage.hidden = true;
  }
}

function nextMove() {
  const route = routes[state.lap];
  const nextShop = route.find(tile => tile.index > state.index && tile.type === "shop");
  const departingStop = state.index === 0 || route[state.index].type === "shop";
  let maximum = nextShop
    ? Math.min(config.maxDiceFace, nextShop.index - state.index - Number(departingStop))
    : config.maxDiceFace;
  if (state.lap === 1 && nextShop && !state.landedOnChanceSinceShop) {
    // Until a chance tile is landed on, the last chance before the shop is the furthest legal move.
    const lastChance = route.slice(state.index + 1, nextShop.index).findLast(tile => tile.type === "chance");
    maximum = Math.min(maximum, lastChance.index - state.index);
  }
  const roll = 1 + Math.floor(Math.random() * maximum);
  return { roll, steps: Math.min(roll, route.length - state.index) };
}

async function movePawn() {
  const previous = pawn.getBoundingClientRect();
  state.index = (state.index + 1) % routes[state.lap].length;
  const target = tileNodes[state.index];
  target.append(pawn);
  pawn.classList.add("hopping");
  const destination = pawn.getBoundingClientRect();
  const dx = previous.left - destination.left;
  const dy = previous.top - destination.top;
  try {
    await playMotion(pawn, [
      { transform: "translate(" + dx + "px," + dy + "px)" },
      { transform: "translate(" + dx / 2 + "px," + (dy / 2 - 25) + "px) scale(1.09)" },
      { transform: "translate(0,0)" },
    ], { duration: config.stepDuration, easing: "ease-in-out" });
  } finally {
    pawn.classList.remove("hopping");
  }
  revealCurrent();
  if (!reducedMotion.matches) playCue("pawn-land");
}

async function glowLanding() {
  const tile = tileNodes[state.index];
  tile.classList.add("landing");
  if (reducedMotion.matches) playCue("pawn-land");
  try {
    await waitFor(reducedMotion.matches ? 100 : 460);
  } finally {
    tile.classList.remove("landing");
  }
}

function paragraph(value) {
  const node = document.createElement("p");
  node.textContent = value;
  return node;
}

function openPanel(title, content, actions = [], view = "") {
  panel.dataset.view = view;
  document.querySelector("#panel-title").textContent = title;
  panelBody.replaceChildren(...content);
  panelActions.replaceChildren();
  for (const action of actions) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.clickSound = "";
    button.textContent = action.label;
    button.disabled = action.disabled ?? false;
    if (action.primary) button.className = "primary";
    button.addEventListener("click", action.run);
    panelActions.append(button);
  }
  if (!panel.open) panel.showModal();
  panelBody.scrollTop = 0;
}

function closePanel() {
  panel.close();
}


function productArt(item, owned) {
  const art = document.createElement("span");
  art.className = "shop-product-art";
  const image = new Image();
  image.src = asset(item.image ?? "assets/shop/" + item.id + ".png");
  image.alt = "";
  art.append(image);
  if (owned) {
    const mark = document.createElement("span");
    mark.className = "shop-product-mark";
    mark.textContent = "✓";
    mark.setAttribute("aria-hidden", "true");
    art.append(mark);
  }
  return art;
}

function openInventory() {
  if (state.moving || storyDialog.open || shopDialog.open) return;
  const grid = document.createElement("div");
  grid.className = "inventory-grid";
  const products = config.shops.flatMap(shops => Object.values(shops).flat());
  for (const item of products) {
    const owned = state.owned.has(item.id);
    const hasAd = Object.hasOwn(embedded, shopAdPath(item));
    const card = document.createElement(hasAd ? "button" : "div");
    card.className = "shop-product";
    card.dataset.status = owned ? "owned" : "locked";

    const name = document.createElement("strong");
    name.className = "shop-product-name";
    name.textContent = item.name;
    const label = document.createElement("span");
    label.className = "inventory-state";
    label.textContent = (owned ? "已购置" : "未购置") + (hasAd ? " · 查看广告" : " · 暂无广告");
    card.append(productArt(item, owned), name, label);
    if (hasAd) {
      card.type = "button";
      card.addEventListener("click", () => {
        if (!activeAd && !adDialog.open) startAd(item, true, card);
      });
    }
    grid.append(card);
  }
  openPanel("家电清单", [grid], [], "inventory");
}

function openJournal() {
  if (state.moving || storyDialog.open || shopDialog.open) return;
  const journalState = rewind?.live ?? state;
  const timeline = document.createElement("div");
  for (let lap = 0; lap <= journalState.lap; lap += 1) {
    const period = document.createElement("section");
    period.className = "journal-period";
    const title = document.createElement("h3");
    title.textContent = config.years[lap] + " 年";
    const entries = document.createElement("ol");
    for (const message of journalState.journal[lap]) {
      const entry = document.createElement("li");
      entry.className = "journal-entry";
      entry.textContent = message;
      entries.append(entry);
    }
    period.append(title);
    if (!rewind && lapHistory[lap].complete) {
      const actions = document.createElement("div");
      actions.className = "rewind-row";
      const replay = document.createElement("button");
      replay.className = "rewind-button";
      replay.type = "button";
      replay.textContent = "回溯";
      replay.setAttribute("aria-label", "回溯第 " + (lap + 1) + " 圈");
      replay.addEventListener("click", () => startRewind(lap));
      actions.append(replay);
      period.append(actions);
    }
    period.append(entries);
    timeline.append(period);
  }
  openPanel("生活记录", [timeline], [], "journal");
}

function drawLapState() {
  yearNumber.textContent = state.year;
  lapNumber.textContent = (rewind ? "回溯 · " : "") + "第 " + (state.lap + 1) + " 圈";
  exitRewind.hidden = !rewind;
  rollButton.disabled = state.finished;
  if (state.finished) rollButton.dataset.finished = "";
  else delete rollButton.dataset.finished;
  updateCoins();
  setLapMusic();
  syncMusic();
  drawBoard();
  tileNodes[state.index].append(pawn);
  revealCurrent();
}

async function startRewind(lap) {
  const history = lapHistory[lap];
  if (!history?.complete || rewind || state.moving) return;
  rewind = { live: { ...state } };
  Object.assign(state, {
    lap,
    index: 0,
    year: config.years[lap],
    coins: config.startingBalances[lap],
    owned: new Set(history.openingOwned),
    journal: config.years.map(() => []),
    landedOnChanceSinceShop: false,
    finished: false,
  });
  record("起始存款" + state.coins + "元。");
  closePanel();
  drawLapState();
  await openHomeVideo(homeVideos[lap].opening);
  rollButton.focus({ preventScroll: true });
  announce("回溯第 " + (lap + 1) + " 圈，从起点重新掷骰。");
}

function endRewind(completed = false) {
  if (!rewind) return;
  storyVideoPreloader.cancel();
  const live = rewind.live;
  if (completed) live.journal[state.lap] = state.journal[state.lap];
  Object.assign(state, live);
  rewind = undefined;
  drawLapState();
  openJournal();
  announce(completed ? "回溯已完成，生活记录已更新。" : "已返回当前进度。");
}

function drawShop() {
  const { items, pending, watched, celebrating } = shopVisit;
  const products = items.map(item => {
    const owned = state.owned.has(item.id);
    const viewed = watched.has(item.id);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "shop-product";
    card.dataset.status = owned ? "owned" : viewed ? "watched" : "pending";
    card.disabled = celebrating;

    const art = productArt(item, owned);
    const name = document.createElement("strong");
    name.className = "shop-product-name";
    name.textContent = item.name;
    const label = document.createElement("span");
    label.className = "shop-product-state";
    const statusIcon = document.createElement("span");
    statusIcon.className = "shop-product-state-icon";
    statusIcon.setAttribute("aria-hidden", "true");
    statusIcon.textContent = owned || viewed ? "✓" : "";
    label.append(statusIcon, owned ? "已购置" : viewed ? "已看完" : "待观看");
    card.append(art, name);
    if (item.price !== undefined) {
      const price = document.createElement("span");
      price.className = "shop-product-price";
      price.textContent = item.price + " 元";
      card.append(price);
    }
    card.append(label);
    if (owned || viewed) {
      const priceText = item.price !== undefined ? "，" + item.price + " 元" : "";
      card.setAttribute("aria-label", item.name + priceText + "，复看广告");
    }
    card.addEventListener("click", () => {
      if (activeAd || adDialog.open || card.disabled) return;
      startAd(item, owned || viewed, card);
    });
    return card;
  });
  shopProducts.replaceChildren(...products);
  shopCoins.textContent = state.coins;
  shopProgress.textContent = pending.length ? "已看 " + watched.size + "/" + pending.length : "已全部购置";
  shopClose.hidden = !canLeaveShop();
}

function clearShopFeedback() {
  clearTimeout(shopFeedbackTimer);
  shopSuccess.replaceChildren();
  shopConfetti.hidden = true;
  shopConfetti.replaceChildren();
  shopDialog.classList.remove("celebrate");
}

function canLeaveShop() {
  return Boolean(shopVisit && !shopVisit.celebrating);
}

function openShop(index) {
  if (shopDialog.open) return;
  const items = config.shops[state.lap][index];
  const pending = items.filter(item => !state.owned.has(item.id));
  shopVisit = { items, pending, watched: new Set(), settled: pending.length === 0, celebrating: false };
  clearShopFeedback();
  shopError.hidden = true;
  drawShop();
  shopDialog.showModal();
  clearTimeout(shopEntryHintTimer);
  shopEntryHint.hidden = false;
  shopEntryHintTimer = setTimeout(() => { shopEntryHint.hidden = true; }, 3200);
  focusShop();
}

function focusShop() {
  const target = shopProducts.querySelector('button[data-status="pending"]:enabled') ?? shopClose;
  target?.focus({ preventScroll: true });
}

async function settleShop() {
  const { pending, watched } = shopVisit;
  if (shopVisit.settled || watched.size !== pending.length) return;
  const total = pending.reduce((sum, item) => sum + item.price, 0);
  if (state.coins < total) {
    shopError.textContent = "本店合计 " + total + " 元，当前存款 " + state.coins + " 元。余额不足，可以离店。";
    shopError.hidden = false;
    return;
  }

  shopVisit.settled = true;
  shopVisit.celebrating = true;
  state.coins -= total;
  const names = pending.map(item => {
    state.owned.add(item.id);
    return item.name;
  });
  updateCoins();
  record("购置了" + names.join("、") + "，存款扣除 " + total + "。");
  drawShop();
  shopDialog.classList.add("celebrate");
  playCue("purchase-complete");
  if (!reducedMotion.matches) {
    burstConfetti();
    await waitFor(320);
  }
  const title = document.createElement("strong");
  title.textContent = "全部购置成功";
  const cost = document.createElement("span");
  cost.textContent = "存款已扣除 " + total;
  shopSuccess.replaceChildren(title, cost);
  shopVisit.celebrating = false;
  shopFeedbackTimer = setTimeout(clearShopFeedback, 1600);
}

function burstConfetti() {
  const colors = ["#bf6744", "#f4cd75", "#859359", "#fff3cd", "#7299a0"];
  const pieces = Array.from({ length: 30 }, (_, index) => {
    const ribbon = document.createElement("span");
    const angle = index * 2.39996;
    const distance = 87 + (index % 7) * 22;
    ribbon.style.setProperty("--burst-x", (Math.cos(angle) * distance).toFixed(1) + "px");
    ribbon.style.setProperty("--burst-y", (Math.sin(angle) * distance).toFixed(1) + "px");
    ribbon.style.setProperty("--burst-color", colors[index % colors.length]);
    ribbon.style.setProperty("--burst-turn", (index * 57) + "deg");
    return ribbon;
  });
  shopConfetti.replaceChildren(...pieces);
  shopConfetti.hidden = false;
}

function playAd() {
  const session = activeAd;
  if (!session) return;
  session.video.play().catch(() => {
    if (session === activeAd && !session.failed) adStatus.textContent = "点击播放继续观看";
  });
}

function closeAd(session) {
  activeAd = null;
  session.events.abort();
  session.video.pause();
  adDialog.close();
  adScreen.replaceChildren();
  session.invoker.focus({ preventScroll: true });
}

function showStoryVideo(source, { title, showCompletion = false }) {
  return new Promise(resolve => {
    const warmedVideo = storyVideoPreloader.take(source);
    if (warmedVideo) {
      const previousVideo = storyVideo;
      storyVideo = warmedVideo;
      bindStoryVideoEvents(storyVideo);
      previousVideo.replaceWith(storyVideo);
      previousVideo.pause();
      previousVideo.removeAttribute("src");
      previousVideo.load();
    } else {
      storyVideo.preload = "auto";
      storyVideo.src = source;
    }
    activeStoryVideo = { source, showCompletion, resolve };
    homeVideoDialog.setAttribute("aria-label", title);
    storyVideo.hidden = false;
    storyVideoStatus.hidden = true;
    storyVideoProgress.hidden = true;
    storyCompletion.hidden = true;
    homeVideoDialog.showModal();
    syncMusic();
    playStoryVideo();
  });
}

function playStoryVideo() {
  const session = activeStoryVideo;
  if (!session || storyVideo.hidden || !storyVideo.paused) return;
  if (storyVideo.error) storyVideo.load();
  storyVideo.play().catch(() => {
    if (activeStoryVideo !== session || !homeVideoDialog.open || storyVideo.error || !storyVideo.paused) return;
    showStoryVideoStatus("轻触画面开始观看");
  });
}

function showStoryVideoStatus(message) {
  storyVideoStatus.textContent = message;
  storyVideoStatus.hidden = false;
  storyVideoStatus.focus({ preventScroll: true });
}

function openHomeVideo(path) {
  if (!path) return;
  return showStoryVideo(storyMediaUrl(path), { title: "家的故事" });
}

async function startOpeningStory() {
  await showStoryVideo(openingVideo, { title: "开场视频" });
  await openHomeVideo(homeVideos[0].opening);
  openingPending = false;
  document.body.classList.remove("opening-story");
  rollButton.disabled = false;
  rollButton.focus({ preventScroll: true });
  syncMusic();
}

function updateStoryVideoProgress() {
  const { duration, currentTime } = storyVideo;
  const available = Boolean(activeStoryVideo && !storyVideo.hidden && !storyVideo.error && Number.isFinite(duration) && duration > 0);
  storyVideoProgress.hidden = !available;
  if (!available) return;
  storyVideoProgress.max = String(duration);
  storyVideoProgress.value = String(currentTime);
}

storyVideoProgress.addEventListener("input", () => {
  if (!storyVideoProgress.hidden) storyVideo.currentTime = storyVideoProgress.valueAsNumber;
});
homeVideoDialog.addEventListener("click", event => {
  if (event.target !== storyVideoProgress) playStoryVideo();
});
homeVideoDialog.addEventListener("keydown", event => {
  if (storyVideoStatus.hidden || (event.key !== "Enter" && event.key !== " ")) return;
  event.preventDefault();
  playStoryVideo();
});
storyRestart.addEventListener("click", () => window.location.reload());
function preloadNextStoryVideo() {
  const source = activeStoryVideo?.source;
  if (!source) return;
  const index = storyVideoSequence.indexOf(source);
  const rewindEnding = rewind && source === storyMediaUrl(homeVideos[state.lap][0]);
  const next = index < 0 || rewindEnding ? null : storyVideoSequence[index + 1];
  storyVideoPreloader.update(next, storyVideo);
}

function bindStoryVideoEvents(video) {
  const on = (name, listener) => video.addEventListener(name, event => {
    if (video === storyVideo) listener(event);
  });
  for (const event of ["loadedmetadata", "durationchange", "timeupdate"]) {
    on(event, updateStoryVideoProgress);
  }
  for (const event of ["timeupdate", "progress"]) on(event, preloadNextStoryVideo);
  for (const event of ["waiting", "seeking"]) on(event, () => storyVideoPreloader.cancel());
  on("contextmenu", event => event.preventDefault());
  on("playing", () => {
    storyVideoStatus.hidden = true;
    preloadNextStoryVideo();
  });
  on("ended", () => {
    if (!activeStoryVideo || !storyVideo.ended || !homeVideoDialog.open) return;
    if (!activeStoryVideo.showCompletion) {
      homeVideoDialog.close();
      return;
    }
    storyVideo.hidden = true;
    storyVideoStatus.hidden = true;
    storyVideoProgress.hidden = true;
    homeVideoDialog.setAttribute("aria-label", "体验结束");
    storyCompletion.hidden = false;
    storyRestart.focus({ preventScroll: true });
  });
  on("error", () => {
    if (!activeStoryVideo?.source || !homeVideoDialog.open) return;
    storyVideoProgress.hidden = true;
    showStoryVideoStatus("视频暂时无法加载，轻触画面重试");
  });
}
bindStoryVideoEvents(storyVideo);

homeVideoDialog.addEventListener("cancel", event => {
  if (activeStoryVideo?.source) event.preventDefault();
});
homeVideoDialog.addEventListener("close", () => {
  const session = activeStoryVideo;
  if (!session) return;
  activeStoryVideo = undefined;
  if (session.source) {
    storyVideo.pause();
    storyVideo.removeAttribute("src");
    storyVideo.load();
  }
  syncMusic();
  session.resolve();
});

async function startNextLap() {
  const nextLap = state.lap + 1;
  const nextLabel = "第 " + (nextLap + 1) + " 圈";
  const nextYear = config.years[nextLap];
  const welcome = "欢迎进入" + nextYear + "年。";
  lapTransitionTitle.textContent = welcome;
  lapTransition.showModal();
  document.body.classList.add("year-transition-active");
  lapTransitionShade.hidden = false;
  announce(welcome);
  playCue("next-lap");
  syncMusic();
  const changingNumbers = [yearNumber, coinsValue];
  const startedAt = performance.now();
  try {
    await Promise.all([
      playMotion(lapTransition, [
        { opacity:0, transform:"translateY(12px) scale(.95)" },
        { opacity:1, transform:"translateY(0) scale(1)" },
      ], { duration:360, easing:"ease-out" }),
      ...changingNumbers.map(number => playMotion(number, [
        { opacity:1, transform:"translateY(0)" },
        { opacity:0, transform:"translateY(-7px)" },
      ], { duration:360, easing:"ease-in" })),
    ]);
    state.lap = nextLap;
    state.year = nextYear;
    lapHistory[nextLap].openingOwned = new Set(state.owned);
    state.landedOnChanceSinceShop = false;
    state.coins = config.startingBalances[nextLap];
    record("开启新一圈，起始存款" + state.coins + "元。");
    yearNumber.textContent = nextYear;
    updateCoins();
    for (const number of changingNumbers) {
      playMotion(number, [
        { opacity:0, transform:"translateY(7px)" },
        { opacity:1, transform:"translateY(0)" },
      ], { duration:280, easing:"ease-out" });
    }
    setLapMusic();
    syncMusic();
    drawBoard();
    tileNodes[0].append(pawn);
    lapNumber.textContent = nextLabel;
    revealCurrent();
    await waitFor(Math.max(0, nextLapDuration - (performance.now() - startedAt)));
    await playMotion(lapTransition, [
      { opacity:1 },
      { opacity:0 },
    ], { duration:220, easing:"ease-in" });
  } finally {
    lapTransition.close();
    lapTransitionShade.hidden = true;
    document.body.classList.remove("year-transition-active");
    syncMusic();
  }
  await openHomeVideo(homeVideos[nextLap].opening);
  announce(nextLabel + "开始，当前年份" + nextYear + "年，起始存款" + state.coins + "元。");
}

function shopAdPath(item) {
  return "assets/shop/" + item.id + "-demo.mp4";
}

function startAd(item, replay, invoker) {
  storyVideoPreloader.cancel();
  activeAd?.events.abort();
  const video = document.createElement("video");
  const events = new AbortController();
  const session = { item, video, events, replay, invoker, failed: false };
  activeAd = session;
  video.playsInline = true;
  video.preload = "auto";
  video.setAttribute("aria-label", item.name + "广告视频");
  const options = { signal: events.signal };
  video.addEventListener("timeupdate", () => {
    if (Number.isFinite(video.duration) && video.duration > 0) {
      adProgress.value = video.currentTime / video.duration;
    }
  }, options);
  video.addEventListener("playing", () => {
    adPlay.textContent = "暂停";
    adStatus.textContent = "播放中";
  }, options);
  video.addEventListener("pause", () => {
    if (session.failed || video.ended) return;
    adPlay.textContent = "播放";
    adStatus.textContent = "已暂停";
  }, options);
  video.addEventListener("error", () => {
    session.failed = true;
    adPlay.textContent = "重试";
    adStatus.textContent = "视频加载失败，可以重新播放。";
  }, options);
  video.addEventListener("ended", async () => {
    if (activeAd !== session || session.failed || !video.ended || !adDialog.open) return;
    playCue("ad-watched");
    closeAd(session);
    if (session.replay) return;
    shopVisit.watched.add(item.id);
    await settleShop();
    drawShop();
    focusShop();
  }, options);

  adTitle.textContent = item.name + "广告";
  adExit.textContent = replay ? "退出复看" : "关闭广告";
  adPlay.textContent = "播放";
  adProgress.value = 0;
  adStatus.textContent = "正在加载";
  adScreen.replaceChildren(video);
  if (!adDialog.open) adDialog.showModal();
  adPlay.focus({ preventScroll: true });
  video.src = asset(shopAdPath(item));
  playAd();
}

function storyBlock(block) {
  const node = document.createElement("p");
  if (block.reward) node.className = "story-reward";
  else if (block.continuation) node.className = "story-continuation";
  else if (block.text.startsWith("场景：")) node.className = "story-scene";
  node.textContent = block.text;
  return node;
}

function storyBreak(characters, limit) {
  const closing = "，。！？；：、…）》〉】』」”’〕］）％,.!?;:)]}";
  const opening = "（《〈【『「“‘〔［([{";
  const sentenceEnds = "。！？…!?";
  const clauseEnds = "，；：、,;:";
  let sentence;
  let clause;
  let safe;
  for (let index = limit; index > 0; index -= 1) {
    const before = characters[index - 1];
    const after = characters[index];
    if (opening.includes(before) || (after && closing.includes(after))) continue;
    safe ??= index;
    const nearEnd = index > limit - 16 && index >= Math.ceil(limit * .72);
    if (!nearEnd) break;
    let punctuation = index - 1;
    while (punctuation > 0 && "）》〉】』」”’〕］)]}".includes(characters[punctuation])) punctuation -= 1;
    if (sentenceEnds.includes(characters[punctuation])) sentence ??= index;
    if (clauseEnds.includes(characters[punctuation])) clause ??= index;
  }
  return sentence ?? clause ?? safe ?? limit;
}

function splitStoryPages(blocks, height) {
  const pages = [];
  let page = [];
  let offset = 0;
  const fits = () => storyMeasure.getBoundingClientRect().height <= height;

  function finishPage() {
    if (page.length) pages.push(page);
    page = [];
    storyMeasure.replaceChildren();
  }

  for (const block of blocks) {
    let remaining = block.text;
    let continuation = false;
    while (remaining.length) {
      const part = { ...block, text: remaining, offset, continuation };
      const node = storyBlock(part);
      storyMeasure.append(node);
      if (fits()) {
        page.push(part);
        offset += remaining.length;
        break;
      }
      if (page.length) {
        finishPage();
        continue;
      }

      // A paragraph taller than the page needs a typographic break.
      const characters = Array.from(remaining);
      let low = 1;
      let high = characters.length - 1;
      while (low < high) {
        const middle = Math.ceil((low + high) / 2);
        node.textContent = characters.slice(0, middle).join("");
        if (fits()) low = middle;
        else high = middle - 1;
      }
      part.text = characters.slice(0, storyBreak(characters, low)).join("");
      page.push(part);
      offset += part.text.length;
      remaining = remaining.slice(part.text.length);
      continuation = true;
      finishPage();
    }
  }
  finishPage();
  return pages;
}

function renderStoryPage() {
  const { page, pages } = storyView;
  storyPage.replaceChildren(...pages[page].map(storyBlock));
  storyPageCount.hidden = pages.length < 2;
  storyPageCount.textContent = (page + 1) + " / " + pages.length;
  storyPageBack.hidden = page === 0;
  storyPageForward.hidden = page === pages.length - 1;
  storyNext.hidden = !storyPageForward.hidden;
}

function layoutStory() {
  if (!storyView || !storyDialog.open) return;
  const { width, height } = storyBody.getBoundingClientRect();
  if (!width || !height || (storyView.width === width && storyView.height === height)) return;
  storyView.width = width;
  storyView.height = height;
  const anchor = storyView.pages[storyView.page]?.[0].offset ?? 0;
  storyView.pages = splitStoryPages(storyView.blocks, height);
  storyView.page = Math.max(0, storyView.pages.findLastIndex(page => page[0].offset <= anchor));
  renderStoryPage();
}

function turnStoryPage(direction) {
  if (!storyView || !storyDialog.open) return;
  const next = storyView.page + direction;
  if (next < 0 || next >= storyView.pages.length) return;
  storyView.page = next;
  storyPage.getAnimations().forEach(animation => animation.cancel());
  renderStoryPage();
  playCue("page-turn");
  playMotion(storyPage, [
    { opacity:0, transform:"translateX(" + direction * 14 + "px) rotateY(" + direction * -6 + "deg)" },
    { opacity:1, transform:"translateX(0) rotateY(0)" },
  ], { duration:240, easing:"ease-out" });
  const control = direction < 0 && !storyPageBack.hidden ? storyPageBack
    : storyPageForward.hidden ? storyNext : storyPageForward;
  control.focus({ preventScroll: true });
}

function openStory(card, result) {
  if (storyDialog.open || panel.open) return;
  storyDialog.dataset.kind = card.kind;
  storyTitle.textContent = card.kind === "chance" ? "机会" : "事件";
  storyIcon.hidden = false;
  storyIcon.src = asset("assets/icons/" + card.kind + ".png");
  const blocks = card.lines.map(text => ({ text }));
  if (result) blocks.push({ text: result, reward: true });
  storyView = { blocks, page: 0, pages: [] };
  storyPage.replaceChildren();
  storyMeasure.replaceChildren();
  storyDialog.showModal();
  layoutStory();
  (storyPageForward.hidden ? storyNext : storyPageForward).focus({ preventScroll: true });
}

function resolveTile(tile, roll) {
  const prefix = "掷出 " + roll + " 点，到达" + tile.label + "。";
  const card = storyCards[state.lap][tile.index];
  if (card) {
    let result;
    if (card.kind === "chance") {
      state.landedOnChanceSinceShop = true;
      const reward = card.reward;
      state.coins += reward;
      pendingChanceReward = reward;
      result = "存款增加" + reward + "元。";
    }
    record(tile.label + "\n" + card.lines.join("\n") + (result ? "\n" + result : ""));
    announce(prefix + (result ?? ""));
    openStory(card, result);
  } else if (tile.type === "shop") {
    state.landedOnChanceSinceShop = false;
    announce(prefix);
    record("进入家电商店。");
    openShop(tile.index);
  }
}

async function rollDice() {
  if (openingPending || homeVideoDialog.open || state.finished || state.moving || panel.open || storyDialog.open || shopDialog.open || settingsDialog.open) return;
  const { roll, steps } = nextMove();
  enableAudio();
  playCue("roll");
  state.moving = true;
  rollButton.disabled = true;
  settingsOpen.disabled = true;
  try {
    await showDice(roll);
    for (let count = 1; count <= steps; count += 1) {
      await movePawn();
      if (count === steps) await glowLanding();
      const tile = routes[state.lap][state.index];
      if (tile.type === "home" || tile.type === "start_finish") {
        await openHomeVideo(homeVideos[state.lap][tile.index]);
        const milestone = config.midLapYears[state.lap];
        if (tile.type === "home" && milestone && milestone !== state.year) {
          state.year = milestone;
          yearNumber.textContent = milestone;
          record("进入" + milestone + "年。");
          announce("进入" + milestone + "年。");
        }
      }
    }
    if (state.index === 0) {
      record("完成第 " + (state.lap + 1) + " 圈。");
      if (rewind) {
        endRewind(true);
        return;
      }
      lapHistory[state.lap].complete = true;
      if (state.lap < routes.length - 1) {
        await startNextLap();
      } else {
        state.finished = true;
        rollButton.dataset.finished = "";
        await showStoryVideo(storyMediaUrl(endingVideo), { title: "片尾", showCompletion: true });
      }
    } else {
      resolveTile(routes[state.lap][state.index], roll);
    }
  } finally {
    state.moving = false;
    rollButton.disabled = state.finished;
    settingsOpen.disabled = false;
    if (!panel.open && !storyDialog.open && !shopDialog.open) rollButton.focus({ preventScroll: true });
  }
}

function showRoomError() {
  retry.hidden = false;
}

yearNumber.textContent = config.years[0];
record("开启第一圈，起始存款" + state.coins + "元。");
setLapMusic();
drawBoard();
drawDice();
tileNodes[0].append(pawn);
revealCurrent();
updateCoins();
rollButton.addEventListener("click", rollDice);
exitRewind.addEventListener("click", () => {
  if (!state.moving && !homeVideoDialog.open) endRewind();
});
settingsOpen.addEventListener("click", () => {
  if (!state.moving && !settingsDialog.open) settingsDialog.showModal();
});
settingsDialog.addEventListener("close", () => settingsOpen.focus({ preventScroll: true }));
sfxInput.addEventListener("input", () => {
  sfxVolume = Number(sfxInput.value) / 100;
  sfxValue.textContent = sfxInput.value + "%";
  if (sfxVolume === 0) {
    for (const name of playingSounds.keys()) stopCue(name);
  } else {
    enableAudio();
    for (const playback of playingSounds.values()) playback.setVolume?.();
  }
});
musicInput.addEventListener("input", () => {
  musicVolume = Number(musicInput.value) / 100;
  musicValue.textContent = musicInput.value + "%";
  syncMusic();
});
document.querySelector("#inventory").addEventListener("click", openInventory);
document.querySelector("#journal").addEventListener("click", openJournal);
document.querySelector("[data-close]").addEventListener("click", closePanel);
storyIcon.addEventListener("error", () => { storyIcon.hidden = true; });
new ResizeObserver(layoutStory).observe(storyBody);
storyPageBack.addEventListener("click", () => turnStoryPage(-1));
storyPageForward.addEventListener("click", () => turnStoryPage(1));
storyDialog.addEventListener("keydown", event => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  turnStoryPage(event.key === "ArrowLeft" ? -1 : 1);
});
for (const button of storyDialog.querySelectorAll("[data-story-dismiss]")) {
  button.addEventListener("click", () => {
    if (isChanceContinue(button)) {
      const origin = button.getBoundingClientRect();
      const amount = pendingChanceReward;
      pendingChanceReward = 0;
      updateCoins();
      playCue("chance-continue");
      storyDialog.close();
      if (amount > 0) showChanceReward(amount, origin);
      return;
    }
    storyDialog.close();
  });
}
storyDialog.addEventListener("close", () => {
  storyView = undefined;
  if (pendingChanceReward) {
    pendingChanceReward = 0;
    updateCoins();
  }
  rollButton.focus({ preventScroll: true });
});
function isChanceContinue(button) {
  return button === storyNext && storyDialog.dataset.kind === "chance";
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button || button.disabled) return;
  syncMusic();
  enableAudio();
  if (button.dataset.clickSound !== undefined && !isChanceContinue(button)) playCue("click");
}, { capture: true });

shopClose.addEventListener("click", () => {
  if (canLeaveShop()) shopDialog.close();
});
shopDialog.addEventListener("cancel", event => {
  if (!canLeaveShop()) event.preventDefault();
});
shopDialog.addEventListener("close", () => {
  clearTimeout(shopEntryHintTimer);
  shopEntryHint.hidden = true;
  clearShopFeedback();
  rollButton.focus({ preventScroll: true });
});
adExit.addEventListener("click", () => {
  if (activeAd) closeAd(activeAd);
});
adDialog.addEventListener("cancel", event => {
  event.preventDefault();
  if (activeAd) closeAd(activeAd);
});
adPlay.addEventListener("click", () => {
  if (!activeAd) return;
  if (activeAd.failed) startAd(activeAd.item, activeAd.replay, activeAd.invoker);
  else if (activeAd.video.paused) playAd();
  else activeAd.video.pause();
});
lapTransition.addEventListener("cancel", event => event.preventDefault());
document.addEventListener("visibilitychange", () => {
  if (document.hidden) activeAd?.video.pause();
});
panel.addEventListener("click", event => {
  if (event.target === panel) closePanel();
});
roomImage.addEventListener("error", showRoomError);
roomImage.addEventListener("load", () => { retry.hidden = true; });
if (roomImage.complete && !roomImage.naturalWidth) showRoomError();
retry.addEventListener("click", () => {
  retry.hidden = true;
  roomImage.src = roomSources[state.lap];
});
rollButton.disabled = true;
startOpeningStory();

