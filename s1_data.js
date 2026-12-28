// 小芽英语 · S1 系统版 12 个月课程数据（Unit 1 – Unit 12）
// 对齐：26 字母 / 144 核心词 / 48 情感感叹句 / 48 首推荐儿歌

const S1_UNITS = [
  {
    id: 'u1', num: 1, month: '第1月', cls: 'c1', emoji: '👀',
    nameEn: 'Body Parts', nameZh: '身体部位',
    goal: '熟悉五官、头部、手脚、肢体的说法',
    tip: '洗澡或穿衣服时边指边说：“Touch your nose! Where are your hands?”',
    letters: [
      { upper: 'A', lower: 'a', word: 'arm', zh: '手臂', emoji: '💪' },
      { upper: 'B', lower: 'b', word: 'belly', zh: '肚子', emoji: '🫃' }
    ],
    songs: [
      'Head, Shoulders, Knees and Toes',
      "If You're Happy and You Know It",
      'Open Shut Them',
      'Two Little Eyes'
    ],
    sentences: [
      { en: 'Look at my eyes!', zh: '看我的眼睛！', emoji: '👀' },
      { en: 'Touch your nose!', zh: '摸摸你的鼻子！', emoji: '👃' },
      { en: 'Clap your hands!', zh: '拍拍小手！', emoji: '👏' },
      { en: 'Ouch! My knee!', zh: '哎呀！我的膝盖！', emoji: '🦵' }
    ],
    words: [
      { id: 'head', en: 'head', zh: '头', emoji: '🙆', phrase: 'Touch your head!' },
      { id: 'hair', en: 'hair', zh: '头发', emoji: '💇', phrase: 'Soft hair!' },
      { id: 'eye', en: 'eye', zh: '眼睛', emoji: '👀', phrase: 'Open your eyes!' },
      { id: 'ear', en: 'ear', zh: '耳朵', emoji: '👂', phrase: 'Listen with ears!' },
      { id: 'nose', en: 'nose', zh: '鼻子', emoji: '👃', phrase: 'Touch your nose!' },
      { id: 'mouth', en: 'mouth', zh: '嘴巴', emoji: '👄', phrase: 'Open your mouth!' },
      { id: 'face', en: 'face', zh: '脸', emoji: '😊', phrase: 'Wash your face!' },
      { id: 'hand', en: 'hand', zh: '手', emoji: '✋', phrase: 'Wave your hand!' },
      { id: 'finger', en: 'finger', zh: '手指', emoji: '☝️', phrase: 'Wiggle fingers!' },
      { id: 'arm', en: 'arm', zh: '手臂', emoji: '💪', phrase: 'Big strong arm!' },
      { id: 'leg', en: 'leg', zh: '腿', emoji: '🦵', phrase: 'Shake your legs!' },
      { id: 'foot', en: 'foot', zh: '脚', emoji: '🦶', phrase: 'Stamp your foot!' }
    ]
  },
  {
    id: 'u2', num: 2, month: '第2月', cls: 'c2', emoji: '👨‍👩‍👧',
    nameEn: 'My Family', nameZh: '家庭与玩具',
    goal: '熟悉家庭成员、称呼、宠物和常见玩具的说法',
    tip: '翻家庭相册或睡前抱抱时说：“I love you, Mummy/Daddy! Big hug!”',
    letters: [
      { upper: 'C', lower: 'c', word: 'cat', zh: '小猫', emoji: '🐱' },
      { upper: 'D', lower: 'd', word: 'dog', zh: '小狗', emoji: '🐶' }
    ],
    songs: ['Finger Family', 'I Love My Family', 'B-I-N-G-O', 'Teddy Bear, Teddy Bear'],
    sentences: [
      { en: 'I love you, Mummy!', zh: '我爱你，妈妈！', emoji: '💖' },
      { en: 'What a cute baby!', zh: '多可爱的宝宝呀！', emoji: '👶' },
      { en: 'Big hug!', zh: '大大的抱抱！', emoji: '🤗' },
      { en: "Let's play together!", zh: '我们一起玩吧！', emoji: '🧸' }
    ],
    words: [
      { id: 'mummy', en: 'mummy', zh: '妈妈', emoji: '👩', phrase: 'I love Mummy!' },
      { id: 'daddy', en: 'daddy', zh: '爸爸', emoji: '👨', phrase: 'Hello, Daddy!' },
      { id: 'baby', en: 'baby', zh: '宝宝', emoji: '👶', phrase: 'Sweet little baby!' },
      { id: 'grandma', en: 'grandma', zh: '奶奶/外婆', emoji: '👵', phrase: 'Dear Grandma!' },
      { id: 'grandpa', en: 'grandpa', zh: '爷爷/外公', emoji: '👴', phrase: 'Kind Grandpa!' },
      { id: 'family', en: 'family', zh: '家庭', emoji: '👨‍👩‍👧', phrase: 'Happy family!' },
      { id: 'cat', en: 'cat', zh: '小猫', emoji: '🐱', phrase: 'Meow! A cute cat!' },
      { id: 'dog', en: 'dog', zh: '小狗', emoji: '🐶', phrase: 'Woof! A happy dog!' },
      { id: 'ball', en: 'ball', zh: '球', emoji: '⚽', phrase: 'Bounce the ball!' },
      { id: 'teddy', en: 'teddy', zh: '泰迪熊', emoji: '🧸', phrase: 'Hug the teddy!' },
      { id: 'doll', en: 'doll', zh: '洋娃娃', emoji: '🪆', phrase: 'Pretty doll!' },
      { id: 'blocks', en: 'blocks', zh: '积木', emoji: '🧱', phrase: 'Build with blocks!' }
    ]
  },
  {
    id: 'u3', num: 3, month: '第3月', cls: 'c3', emoji: '👕',
    nameEn: 'Clothes & Wash', nameZh: '个人形象',
    goal: '熟悉衣服、鞋帽、穿戴和洗漱的说法',
    tip: '每天早上穿衣刷牙时用：“Put on your shoes! Wash, wash, wash!”',
    letters: [
      { upper: 'E', lower: 'e', word: 'egg', zh: '鸡蛋', emoji: '🥚' },
      { upper: 'F', lower: 'f', word: 'face', zh: '脸', emoji: '😊' }
    ],
    songs: ['Put On Your Shoes', 'Brush Your Teeth', 'Wash Your Hands', 'This Is the Way We Get Dressed'],
    sentences: [
      { en: 'You look so pretty!', zh: '你看起来真漂亮！', emoji: '✨' },
      { en: 'Put on your shoes!', zh: '穿上你的鞋子！', emoji: '👟' },
      { en: 'Wash, wash, wash!', zh: '洗呀洗！', emoji: '🧼' },
      { en: 'All clean! Hooray!', zh: '全都干净啦！好耶！', emoji: '🎉' }
    ],
    words: [
      { id: 'tshirt', en: 'T-shirt', zh: 'T恤', emoji: '👕', phrase: 'A nice T-shirt!' },
      { id: 'dress', en: 'dress', zh: '连衣裙', emoji: '👗', phrase: 'A pretty dress!' },
      { id: 'trousers', en: 'trousers', zh: '裤子', emoji: '👖', phrase: 'Put on trousers!' },
      { id: 'jacket', en: 'jacket', zh: '外套', emoji: '🧥', phrase: 'Warm jacket!' },
      { id: 'hat', en: 'hat', zh: '帽子', emoji: '🧢', phrase: 'Cool hat!' },
      { id: 'socks', en: 'socks', zh: '袜子', emoji: '🧦', phrase: 'Cosy socks!' },
      { id: 'shoes', en: 'shoes', zh: '鞋子', emoji: '👟', phrase: 'Put on shoes!' },
      { id: 'soap', en: 'soap', zh: '肥皂', emoji: '🧼', phrase: 'Bubbly soap!' },
      { id: 'towel', en: 'towel', zh: '毛巾', emoji: '🧻', phrase: 'Soft towel!' },
      { id: 'toothbrush', en: 'toothbrush', zh: '牙刷', emoji: '🪥', phrase: 'Brush your teeth!' },
      { id: 'comb', en: 'comb', zh: '梳子', emoji: '🪮', phrase: 'Comb your hair!' },
      { id: 'mirror', en: 'mirror', zh: '镜子', emoji: '🪞', phrase: 'Look in the mirror!' }
    ]
  },
  {
    id: 'u4', num: 4, month: '第4月', cls: 'c4', emoji: '🍎',
    nameEn: 'Food & Drinks', nameZh: '美味饮食',
    goal: '熟悉早餐、饮品、餐具和水果的说法',
    tip: '吃饭喝水时引导宝贝说：“More, please!” “Yummy, yummy!” “Thank you!”',
    letters: [
      { upper: 'G', lower: 'g', word: 'grapes', zh: '葡萄', emoji: '🍇' },
      { upper: 'H', lower: 'h', word: 'hat', zh: '帽子', emoji: '👒' }
    ],
    songs: ['Do You Like Broccoli?', 'Apples and Bananas', 'Pat-a-Cake', 'Drink Your Milk'],
    sentences: [
      { en: 'Yummy, yummy!', zh: '真好吃呀！', emoji: '😋' },
      { en: 'More, please!', zh: '请再给我一点！', emoji: '🙋' },
      { en: "I'm thirsty!", zh: '我渴啦！', emoji: '🥤' },
      { en: 'Thank you, Mummy!', zh: '谢谢妈妈！', emoji: '🙏' }
    ],
    words: [
      { id: 'milk', en: 'milk', zh: '牛奶', emoji: '🥛', phrase: 'Drink your milk!' },
      { id: 'water', en: 'water', zh: '水', emoji: '💧', phrase: 'Fresh water!' },
      { id: 'juice', en: 'juice', zh: '果汁', emoji: '🧃', phrase: 'Sweet juice!' },
      { id: 'bread', en: 'bread', zh: '面包', emoji: '🍞', phrase: 'Soft bread!' },
      { id: 'egg', en: 'egg', zh: '鸡蛋', emoji: '🥚', phrase: 'Yummy egg!' },
      { id: 'rice', en: 'rice', zh: '米饭', emoji: '🍚', phrase: 'Eat your rice!' },
      { id: 'bowl', en: 'bowl', zh: '碗', emoji: '🥣', phrase: 'A little bowl!' },
      { id: 'spoon', en: 'spoon', zh: '勺子', emoji: '🥄', phrase: 'Use a spoon!' },
      { id: 'cup', en: 'cup', zh: '杯子', emoji: '🥤', phrase: 'Hold your cup!' },
      { id: 'apple', en: 'apple', zh: '苹果', emoji: '🍎', phrase: 'A red apple!' },
      { id: 'banana', en: 'banana', zh: '香蕉', emoji: '🍌', phrase: 'A yellow banana!' },
      { id: 'orange', en: 'orange', zh: '橙子', emoji: '🍊', phrase: 'A sweet orange!' }
    ]
  },
  {
    id: 'u5', num: 5, month: '第5月', cls: 'c1', emoji: '🏠',
    nameEn: 'Daily Life', nameZh: '日常生活',
    goal: '熟悉家具、休闲活动和日常行为的说法',
    tip: '早晚问候固定用 “Good morning!” 和 “Time for bed! Sweet dreams!”',
    letters: [
      { upper: 'I', lower: 'i', word: 'ice cream', zh: '冰淇淋', emoji: '🍦' },
      { upper: 'J', lower: 'j', word: 'juice', zh: '果汁', emoji: '🧃' }
    ],
    songs: ['Good Morning Song', 'Twinkle, Twinkle, Little Star', 'Clean Up Song', 'Five Little Monkeys'],
    sentences: [
      { en: 'Good morning!', zh: '早上好！', emoji: '🌅' },
      { en: 'Time for bed!', zh: '睡觉时间到啦！', emoji: '🛏️' },
      { en: 'Sweet dreams!', zh: '做个甜甜的梦！', emoji: '🌙' },
      { en: 'What a nice day!', zh: '多棒的一天呀！', emoji: '☀️' }
    ],
    words: [
      { id: 'bed', en: 'bed', zh: '床', emoji: '🛏️', phrase: 'Cosy bed!' },
      { id: 'chair', en: 'chair', zh: '椅子', emoji: '🪑', phrase: 'Sit on the chair!' },
      { id: 'table', en: 'table', zh: '桌子', emoji: '🍽️', phrase: 'On the table!' },
      { id: 'sofa', en: 'sofa', zh: '沙发', emoji: '🛋️', phrase: 'Soft sofa!' },
      { id: 'door', en: 'door', zh: '门', emoji: '🚪', phrase: 'Open the door!' },
      { id: 'window', en: 'window', zh: '窗户', emoji: '🪟', phrase: 'Look out the window!' },
      { id: 'lamp', en: 'lamp', zh: '台灯', emoji: '💡', phrase: 'Turn on the lamp!' },
      { id: 'book', en: 'book', zh: '书', emoji: '📖', phrase: 'Read a book!' },
      { id: 'sleep', en: 'sleep', zh: '睡觉', emoji: '😴', phrase: 'Time to sleep!' },
      { id: 'read', en: 'read', zh: '读书', emoji: '📚', phrase: 'Let us read!' },
      { id: 'eat', en: 'eat', zh: '吃饭', emoji: '🍽️', phrase: 'Let us eat!' },
      { id: 'play', en: 'play', zh: '玩耍', emoji: '🎲', phrase: 'Time to play!' }
    ]
  },
  {
    id: 'u6', num: 6, month: '第6月', cls: 'c2', emoji: '🚗',
    nameEn: 'Transport', nameZh: '交通出行',
    goal: '熟悉各种交通工具、交通规则和交通方式的说法',
    tip: '过马路或出门散步时玩：“Red light, stop! Green light, go!”',
    letters: [
      { upper: 'K', lower: 'k', word: 'kite', zh: '风筝', emoji: '🪁' },
      { upper: 'L', lower: 'l', word: 'lamp', zh: '台灯', emoji: '💡' }
    ],
    songs: ['The Wheels on the Bus', 'Row, Row, Row Your Boat', 'Down by the Station', 'Red Light, Green Light'],
    sentences: [
      { en: "Beep beep! Let's go!", zh: '嘀嘀！出发啦！', emoji: '🚗' },
      { en: 'Red light, stop!', zh: '红灯停！', emoji: '🔴' },
      { en: 'Green light, go!', zh: '绿灯行！', emoji: '🟢' },
      { en: 'So fast! Zoom!', zh: '好快呀！嗖！', emoji: '✈️' }
    ],
    words: [
      { id: 'car', en: 'car', zh: '小汽车', emoji: '🚗', phrase: 'Beep beep! A car!' },
      { id: 'bus', en: 'bus', zh: '公交车', emoji: '🚌', phrase: 'A big yellow bus!' },
      { id: 'train', en: 'train', zh: '小火车', emoji: '🚂', phrase: 'Choo choo! A train!' },
      { id: 'airplane', en: 'aeroplane', zh: '飞机', emoji: '✈️', phrase: 'Zoom! An aeroplane!' },
      { id: 'boat', en: 'boat', zh: '小船', emoji: '⛵', phrase: 'Sail the boat!' },
      { id: 'bike', en: 'bike', zh: '自行车', emoji: '🚲', phrase: 'Ride a bike!' },
      { id: 'taxi', en: 'taxi', zh: '出租车', emoji: '🚕', phrase: 'Yellow taxi!' },
      { id: 'firetruck', en: 'fire truck', zh: '消防车', emoji: '🚒', phrase: 'Wee-woo! Fire truck!' },
      { id: 'road', en: 'road', zh: '马路', emoji: '🛣️', phrase: 'On the road!' },
      { id: 'stop', en: 'stop', zh: '停', emoji: '🛑', phrase: 'Red light, stop!' },
      { id: 'go', en: 'go', zh: '走', emoji: '🟢', phrase: 'Green light, go!' },
      { id: 'wait', en: 'wait', zh: '等一等', emoji: '✋', phrase: 'Wait a minute!' }
    ]
  },
  {
    id: 'u7', num: 7, month: '第7月', cls: 'c3', emoji: '🎈',
    nameEn: 'Fun Games', nameZh: '趣味游戏',
    goal: '熟悉基本的数字、指令、动作和游戏活动的说法',
    tip: '在家做指令游戏：喊 “Ready, steady, go! Jump!” 和宝贝一起跳！',
    letters: [
      { upper: 'M', lower: 'm', word: 'milk', zh: '牛奶', emoji: '🥛' },
      { upper: 'N', lower: 'n', word: 'nose', zh: '鼻子', emoji: '👃' }
    ],
    songs: ['One, Two, Buckle My Shoe', 'Walking, Walking', 'Ring Around the Rosie', 'Peekaboo'],
    sentences: [
      { en: 'Ready, steady, go!', zh: '预备，开始！', emoji: '🏁' },
      { en: 'Jump up high!', zh: '跳得高高的！', emoji: '🦘' },
      { en: 'My turn! Your turn!', zh: '轮到我！轮到你！', emoji: '🤝' },
      { en: "That's so fun!", zh: '太好玩啦！', emoji: '😆' }
    ],
    words: [
      { id: 'one', en: 'one', zh: '一', emoji: '1️⃣', phrase: 'One little star!' },
      { id: 'two', en: 'two', zh: '二', emoji: '2️⃣', phrase: 'Two happy hands!' },
      { id: 'three', en: 'three', zh: '三', emoji: '3️⃣', phrase: 'Three balloons!' },
      { id: 'four', en: 'four', zh: '四', emoji: '4️⃣', phrase: 'Four apples!' },
      { id: 'five', en: 'five', zh: '五', emoji: '5️⃣', phrase: 'High five!' },
      { id: 'jump', en: 'jump', zh: '跳', emoji: '🤸', phrase: 'Jump up high!' },
      { id: 'run', en: 'run', zh: '跑', emoji: '🏃', phrase: 'Run, run, run!' },
      { id: 'dance', en: 'dance', zh: '跳舞', emoji: '💃', phrase: 'Let us dance!' },
      { id: 'clap', en: 'clap', zh: '拍手', emoji: '👏', phrase: 'Clap your hands!' },
      { id: 'hide', en: 'hide', zh: '躲起来', emoji: '🙈', phrase: 'Hide and seek!' },
      { id: 'catch', en: 'catch', zh: '接住', emoji: '🙌', phrase: 'Catch the ball!' },
      { id: 'slide', en: 'slide', zh: '滑滑梯', emoji: '🛝', phrase: 'Whee! Slide!' }
    ]
  },
  {
    id: 'u8', num: 8, month: '第8月', cls: 'c4', emoji: '🛒',
    nameEn: 'Go Shopping', nameZh: '开心购物',
    goal: '学会合理购物，享受健康生活，感受生活的美好',
    tip: '在家玩“小小超市”，递东西时说：“Can I have this, please? Here you are!”',
    letters: [
      { upper: 'O', lower: 'o', word: 'orange', zh: '橙子', emoji: '🍊' },
      { upper: 'P', lower: 'p', word: 'pink', zh: '粉色', emoji: '🩷' }
    ],
    songs: ['To Market, To Market', 'Five Currant Buns', 'Yummy Fruit Song', 'Shopping Song'],
    sentences: [
      { en: 'Can I have this, please?', zh: '请问我能要这个吗？', emoji: '🛍️' },
      { en: 'Here you are!', zh: '给你！', emoji: '🤲' },
      { en: 'So many yummy things!', zh: '好多好吃的东西呀！', emoji: '🍓' },
      { en: "Let's go shopping!", zh: '我们去买东西吧！', emoji: '🛒' }
    ],
    words: [
      { id: 'shop', en: 'shop', zh: '商店', emoji: '🏪', phrase: 'Go to the shop!' },
      { id: 'bag', en: 'bag', zh: '购物袋', emoji: '🛍️', phrase: 'Big bag!' },
      { id: 'basket', en: 'basket', zh: '篮子', emoji: '🧺', phrase: 'Fruit basket!' },
      { id: 'coin', en: 'coin', zh: '硬币', emoji: '🪙', phrase: 'Shiny coin!' },
      { id: 'carrot', en: 'carrot', zh: '胡萝卜', emoji: '🥕', phrase: 'Crunchy carrot!' },
      { id: 'tomato', en: 'tomato', zh: '西红柿', emoji: '🍅', phrase: 'Red tomato!' },
      { id: 'strawberry', en: 'strawberry', zh: '草莓', emoji: '🍓', phrase: 'Yummy strawberry!' },
      { id: 'watermelon', en: 'watermelon', zh: '西瓜', emoji: '🍉', phrase: 'Big watermelon!' },
      { id: 'grapes', en: 'grapes', zh: '葡萄', emoji: '🍇', phrase: 'Purple grapes!' },
      { id: 'cake', en: 'cake', zh: '蛋糕', emoji: '🍰', phrase: 'Sweet cake!' },
      { id: 'icecream', en: 'ice cream', zh: '冰淇淋', emoji: '🍦', phrase: 'Cold ice cream!' },
      { id: 'toy', en: 'toy', zh: '玩具', emoji: '🚂', phrase: 'Fun toy!' }
    ]
  },
  {
    id: 'u9', num: 9, month: '第9月', cls: 'c1', emoji: '🎒',
    nameEn: 'Kindergarten', nameZh: '幼儿园伙伴',
    goal: '感受与伙伴们共同游戏的快乐，学会合理表达情绪与分享',
    tip: '和小朋友一起玩时鼓励说：“Let’s share!” “I’m so happy!”',
    letters: [
      { upper: 'Q', lower: 'q', word: 'quack', zh: '嘎嘎叫', emoji: '🦆' },
      { upper: 'R', lower: 'r', word: 'red', zh: '红色', emoji: '❤️' }
    ],
    songs: ['The More We Get Together', "If You're Happy", 'Hello Song', 'Please and Thank You'],
    sentences: [
      { en: 'Hello, my friend!', zh: '你好，我的朋友！', emoji: '👋' },
      { en: "Let's share!", zh: '我们一起分享吧！', emoji: '🤝' },
      { en: "I'm so happy!", zh: '我好开心呀！', emoji: '😄' },
      { en: "It's okay! Sorry!", zh: '没关系！对不起！', emoji: '💕' }
    ],
    words: [
      { id: 'school', en: 'school', zh: '幼儿园/学校', emoji: '🏫', phrase: 'Go to school!' },
      { id: 'teacher', en: 'teacher', zh: '老师', emoji: '👩‍🏫', phrase: 'Hello, teacher!' },
      { id: 'friend', en: 'friend', zh: '朋友', emoji: '🧑‍🤝‍🧑', phrase: 'My best friend!' },
      { id: 'crayon', en: 'crayon', zh: '蜡笔', emoji: '🖍️', phrase: 'Colour with crayon!' },
      { id: 'paper', en: 'paper', zh: '纸', emoji: '📄', phrase: 'Draw on paper!' },
      { id: 'scissors', en: 'scissors', zh: '剪刀', emoji: '✂️', phrase: 'Little scissors!' },
      { id: 'glue', en: 'glue', zh: '胶水', emoji: '🧴', phrase: 'Sticky glue!' },
      { id: 'desk', en: 'desk', zh: '课桌', emoji: '🪑', phrase: 'Sit at the desk!' },
      { id: 'happy', en: 'happy', zh: '开心', emoji: '😊', phrase: 'I am happy!' },
      { id: 'sad', en: 'sad', zh: '难过', emoji: '😢', phrase: 'Do not be sad!' },
      { id: 'angry', en: 'angry', zh: '生气', emoji: '😠', phrase: 'Take a deep breath!' },
      { id: 'share', en: 'share', zh: '分享', emoji: '🤲', phrase: 'Share with friends!' }
    ]
  },
  {
    id: 'u10', num: 10, month: '第10月', cls: 'c2', emoji: '🦁',
    nameEn: 'Animal World', nameZh: '动物朋友',
    goal: '了解动物习性，爱护动物',
    tip: '去动物园或读绘本时模仿叫声与动作：“Roar! What a big lion!”',
    letters: [
      { upper: 'S', lower: 's', word: 'sun', zh: '太阳', emoji: '☀️' },
      { upper: 'T', lower: 't', word: 'tiger', zh: '老虎', emoji: '🐯' }
    ],
    songs: ['Old MacDonald Had a Farm', 'Walking in the Jungle', 'Five Little Ducks', 'Baby Shark'],
    sentences: [
      { en: 'Roar! What a big lion!', zh: '吼！好大一只狮子！', emoji: '🦁' },
      { en: 'Look! A cute panda!', zh: '看！好可爱的熊猫！', emoji: '🐼' },
      { en: 'Be gentle!', zh: '轻一点，要温柔哦！', emoji: '🐾' },
      { en: 'I love animals!', zh: '我爱小动物！', emoji: '💚' }
    ],
    words: [
      { id: 'lion', en: 'lion', zh: '狮子', emoji: '🦁', phrase: 'Roar! A big lion!' },
      { id: 'tiger', en: 'tiger', zh: '老虎', emoji: '🐯', phrase: 'Strong tiger!' },
      { id: 'elephant', en: 'elephant', zh: '大象', emoji: '🐘', phrase: 'Big elephant!' },
      { id: 'monkey', en: 'monkey', zh: '猴子', emoji: '🐵', phrase: 'Cheeky monkey!' },
      { id: 'giraffe', en: 'giraffe', zh: '长颈鹿', emoji: '🦒', phrase: 'Tall giraffe!' },
      { id: 'zebra', en: 'zebra', zh: '斑马', emoji: '🦓', phrase: 'Stripy zebra!' },
      { id: 'panda', en: 'panda', zh: '熊猫', emoji: '🐼', phrase: 'Cute panda!' },
      { id: 'rabbit', en: 'rabbit', zh: '小兔子', emoji: '🐰', phrase: 'Hop, hop, rabbit!' },
      { id: 'duck', en: 'duck', zh: '小鸭子', emoji: '🦆', phrase: 'Quack! Little duck!' },
      { id: 'bird', en: 'bird', zh: '小鸟', emoji: '🐦', phrase: 'Tweet! A bird!' },
      { id: 'fish', en: 'fish', zh: '小鱼', emoji: '🐟', phrase: 'Swim like a fish!' },
      { id: 'bear', en: 'bear', zh: '小熊', emoji: '🐻', phrase: 'Big brown bear!' }
    ]
  },
  {
    id: 'u11', num: 11, month: '第11月', cls: 'c3', emoji: '🏞️',
    nameEn: 'My Community', nameZh: '我的社区',
    goal: '了解周边生活环境，爱上社区生活，拓宽视野',
    tip: '下楼去公园或面包店时说：“Let’s go to the park! Hello, doctor!”',
    letters: [
      { upper: 'U', lower: 'u', word: 'umbrella', zh: '雨伞', emoji: '☂️' },
      { upper: 'V', lower: 'v', word: 'van', zh: '面包车', emoji: '🚐' },
      { upper: 'W', lower: 'w', word: 'water', zh: '水', emoji: '💧' }
    ],
    songs: ['People in My Town', 'The Muffin Man', 'Miss Polly Had a Dolly', "Let's Go to the Park"],
    sentences: [
      { en: "Let's go to the park!", zh: '我们去公园吧！', emoji: '🌳' },
      { en: 'Say hello to the doctor!', zh: '和医生打招呼吧！', emoji: '👩‍⚕️' },
      { en: 'Look at the big zoo!', zh: '看这个大动物园！', emoji: '🦁' },
      { en: 'I love my home!', zh: '我爱我家！', emoji: '🏡' }
    ],
    words: [
      { id: 'park', en: 'park', zh: '公园', emoji: '🏞️', phrase: 'Play in the park!' },
      { id: 'hospital', en: 'hospital', zh: '医院', emoji: '🏥', phrase: 'At the hospital!' },
      { id: 'library', en: 'library', zh: '图书馆', emoji: '📚', phrase: 'Quiet library!' },
      { id: 'bakery', en: 'bakery', zh: '面包店', emoji: '🥐', phrase: 'Yummy bakery!' },
      { id: 'zoo', en: 'zoo', zh: '动物园', emoji: '🦁', phrase: 'Go to the zoo!' },
      { id: 'home', en: 'home', zh: '家', emoji: '🏠', phrase: 'Sweet home!' },
      { id: 'doctor', en: 'doctor', zh: '医生', emoji: '👩‍⚕️', phrase: 'Kind doctor!' },
      { id: 'police', en: 'police', zh: '警察', emoji: '👮', phrase: 'Helpful police!' },
      { id: 'postman', en: 'postman', zh: '邮递员', emoji: '📬', phrase: 'Post is here!' },
      { id: 'driver', en: 'driver', zh: '司机', emoji: '🧑‍✈️', phrase: 'Bus driver!' },
      { id: 'swing', en: 'swing', zh: '秋千', emoji: '🎠', phrase: 'Push the swing!' },
      { id: 'street', en: 'street', zh: '街道', emoji: '🛣️', phrase: 'Walk on the street!' }
    ]
  },
  {
    id: 'u12', num: 12, month: '第12月', cls: 'c4', emoji: '🌈',
    nameEn: 'Nature & Sky', nameZh: '大自然与天气',
    goal: '感受大自然的美好，学会珍爱自然，保护环境',
    tip: '每天看看窗外天气：“Oh, a rainbow! How beautiful!” “It’s raining!”',
    letters: [
      { upper: 'X', lower: 'x', word: 'xylophone', zh: '木琴', emoji: '🎼' },
      { upper: 'Y', lower: 'y', word: 'yellow', zh: '黄色', emoji: '💛' },
      { upper: 'Z', lower: 'z', word: 'zebra', zh: '斑马', emoji: '🦓' }
    ],
    songs: ['Rain, Rain, Go Away', 'Mr. Sun', "How's the Weather?", 'I Can Sing a Rainbow'],
    sentences: [
      { en: 'Oh, a rainbow!', zh: '哇，彩虹！', emoji: '🌈' },
      { en: 'How beautiful!', zh: '真美呀！', emoji: '🌸' },
      { en: "It's raining! Umbrella!", zh: '下雨啦！打伞！', emoji: '☔' },
      { en: 'Look at the bright stars!', zh: '看亮晶晶的星星！', emoji: '⭐' }
    ],
    words: [
      { id: 'sun', en: 'sun', zh: '太阳', emoji: '☀️', phrase: 'Sunny sun!' },
      { id: 'moon', en: 'moon', zh: '月亮', emoji: '🌙', phrase: 'Goodnight moon!' },
      { id: 'star', en: 'star', zh: '星星', emoji: '⭐', phrase: 'Twinkle star!' },
      { id: 'cloud', en: 'cloud', zh: '云朵', emoji: '☁️', phrase: 'Fluffy cloud!' },
      { id: 'rain', en: 'rain', zh: '下雨', emoji: '🌧️', phrase: 'Rain is falling!' },
      { id: 'rainbow', en: 'rainbow', zh: '彩虹', emoji: '🌈', phrase: 'Colourful rainbow!' },
      { id: 'tree', en: 'tree', zh: '大树', emoji: '🌳', phrase: 'Big green tree!' },
      { id: 'flower', en: 'flower', zh: '花朵', emoji: '🌸', phrase: 'Pretty flower!' },
      { id: 'grass', en: 'grass', zh: '小草', emoji: '🌿', phrase: 'Green grass!' },
      { id: 'leaf', en: 'leaf', zh: '树叶', emoji: '🍃', phrase: 'Little leaf!' },
      { id: 'river', en: 'river', zh: '小河', emoji: '🏞️', phrase: 'Blue river!' },
      { id: 'snow', en: 'snow', zh: '下雪', emoji: '❄️', phrase: 'Cold white snow!' }
    ]
  }
];
