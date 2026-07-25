const dimensions = {
  explore: '开放探索',
  execute: '自律执行',
  social: '社交能量',
  empathy: '共情合作',
  sensitivity: '情绪敏感',
  recovery: '压力复原',
  decision: '决策风格',
  boundary: '关系边界',
  values: '价值驱动',
  creative: '创意表达'
};

const questions = [
  { d: 'explore', t: '遇到一个完全陌生的领域时，我会忍不住想先了解它。' },
  { d: 'explore', t: '我常常能从日常小事里联想到新的点子。' },
  { d: 'explore', t: '我愿意尝试与习惯不同的生活方式。' },
  { d: 'explore', t: '比起标准答案，我更喜欢寻找自己的解法。' },
  { d: 'explore', t: '我会因为一次偶然的发现而改变原来的计划。' },
  { d: 'explore', t: '我对不同文化、观点或审美保持好奇。' },
  { d: 'explore', t: '我喜欢想象未来可能出现的各种情景。' },
  { d: 'explore', t: '即使没有实际用途，我也会因为有趣而学习新东西。' },
  { d: 'explore', t: '我很快就会对一成不变的环境感到厌倦。', r: true },
  { d: 'explore', t: '我通常不太愿意走出熟悉的舒适区。', r: true },
  { d: 'execute', t: '我会把重要的事情拆成一个个可以完成的小步骤。' },
  { d: 'execute', t: '答应别人的事，我会尽量按时做到。' },
  { d: 'execute', t: '开始一件事之前，我通常会先想好大致顺序。' },
  { d: 'execute', t: '即使没人监督，我也能完成自己定下的任务。' },
  { d: 'execute', t: '我习惯为常用物品安排固定的位置。' },
  { d: 'execute', t: '面对复杂任务时，我不会轻易把它放到以后。' },
  { d: 'execute', t: '我会定期检查自己的计划是否仍然可行。' },
  { d: 'execute', t: '我认为稳定的积累比偶尔的爆发更可靠。' },
  { d: 'execute', t: '我经常拖到最后一刻才开始行动。', r: true },
  { d: 'execute', t: '计划一旦被打乱，我就很难继续推进。', r: true },
  { d: 'social', t: '在人多的场合，我通常能比较自然地加入谈话。' },
  { d: 'social', t: '我喜欢把刚想到的事立刻分享给身边的人。' },
  { d: 'social', t: '长时间独处后，我会主动寻找交流的机会。' },
  { d: 'social', t: '遇到新朋友时，我愿意先迈出认识对方的那一步。' },
  { d: 'social', t: '我能够在团队里表达自己的意见。' },
  { d: 'social', t: '热闹的活动通常会让我恢复精神。' },
  { d: 'social', t: '我常常是群体里负责活跃气氛的人。' },
  { d: 'social', t: '我喜欢在公开场合展示自己做好的东西。' },
  { d: 'social', t: '在陌生人面前，我很难主动开口。', r: true },
  { d: 'social', t: '社交结束后，我通常需要很久才能恢复精力。', r: true },
  { d: 'empathy', t: '我能察觉到别人没有直接说出口的情绪。' },
  { d: 'empathy', t: '朋友向我倾诉时，我会先理解而不是急着给建议。' },
  { d: 'empathy', t: '我愿意站在别人的处境里重新看一件事。' },
  { d: 'empathy', t: '团队合作中，我会留意是否有人被落下。' },
  { d: 'empathy', t: '我能真心为别人的好消息感到高兴。' },
  { d: 'empathy', t: '即使不同意对方，我也会尊重对方的感受。' },
  { d: 'empathy', t: '别人找我帮忙时，我会认真考虑对方的难处。' },
  { d: 'empathy', t: '我常常成为朋友眼里比较可靠的倾听者。' },
  { d: 'empathy', t: '我不太在意别人心里到底怎么想。', r: true },
  { d: 'empathy', t: '我觉得表达脆弱通常只会让事情变麻烦。', r: true },
  { d: 'sensitivity', t: '我能很快发现自己的情绪发生了变化。' },
  { d: 'sensitivity', t: '环境里的声音、气氛或他人的语气会明显影响我。' },
  { d: 'sensitivity', t: '我会反复回想一段让自己在意的对话。' },
  { d: 'sensitivity', t: '我对批评的感受通常比表面看起来更深。' },
  { d: 'sensitivity', t: '我很容易被一首歌、一部电影或一个场景触动。' },
  { d: 'sensitivity', t: '心情不好时，我需要先独处一会儿才能整理清楚。' },
  { d: 'sensitivity', t: '我会注意到别人忽略的细节变化。' },
  { d: 'sensitivity', t: '我对关系里的冷淡或疏远很敏锐。' },
  { d: 'sensitivity', t: '无论发生什么，我都很少受到情绪影响。', r: true },
  { d: 'sensitivity', t: '我通常不会把小事放在心上。', r: true },
  { d: 'recovery', t: '遇到挫折后，我能慢慢找回行动的力气。' },
  { d: 'recovery', t: '我知道几种适合自己的放松方式。' },
  { d: 'recovery', t: '事情失控时，我仍能先处理眼前最重要的一步。' },
  { d: 'recovery', t: '我能从失败中总结经验，而不是只否定自己。' },
  { d: 'recovery', t: '压力很大时，我愿意向可信任的人求助。' },
  { d: 'recovery', t: '经历低谷后，我通常会比以前更了解自己。' },
  { d: 'recovery', t: '我可以允许自己暂时停下来，而不觉得这等于放弃。' },
  { d: 'recovery', t: '我遇到意外时能较快地调整原计划。' },
  { d: 'recovery', t: '一件坏事发生后，我会很久都无法恢复。', r: true },
  { d: 'recovery', t: '我常常因为害怕失败而不敢开始。', r: true },
  { d: 'decision', t: '做重要决定时，我会主动列出事实和选项。' },
  { d: 'decision', t: '我能在信息不完整时先做出阶段性决定。' },
  { d: 'decision', t: '我会认真区分“我想要”和“别人希望我得到”。' },
  { d: 'decision', t: '直觉给出答案时，我通常会留意它。' },
  { d: 'decision', t: '我会根据事情的长期影响调整眼前选择。' },
  { d: 'decision', t: '意见不一致时，我能解释自己做决定的理由。' },
  { d: 'decision', t: '我会给自己设定一个停止纠结的时间点。' },
  { d: 'decision', t: '我愿意为自己的选择承担相应的结果。' },
  { d: 'decision', t: '我经常因为担心选错而迟迟无法决定。', r: true },
  { d: 'decision', t: '我通常会随大多数人的选择走。', r: true },
  { d: 'boundary', t: '我能清楚地说出自己现在是否有余力帮忙。' },
  { d: 'boundary', t: '即使关系亲近，我也保留一部分属于自己的时间。' },
  { d: 'boundary', t: '当别人越过我的底线时，我会明确表达不舒服。' },
  { d: 'boundary', t: '我不需要通过不断回应消息来证明关系还在。' },
  { d: 'boundary', t: '我能接受重要的人和自己拥有不同的生活。' },
  { d: 'boundary', t: '拒绝别人后，我不会一直为此感到内疚。' },
  { d: 'boundary', t: '我愿意让别人知道自己真正需要什么。' },
  { d: 'boundary', t: '我会给自己留出不被打扰的空间。' },
  { d: 'boundary', t: '我常常为了维持和平而答应自己不想做的事。', r: true },
  { d: 'boundary', t: '我很难在亲密关系里保留自己的想法。', r: true },
  { d: 'values', t: '做选择时，我会优先考虑这件事是否符合自己的价值观。' },
  { d: 'values', t: '我希望做的事不仅有效，也对自己有意义。' },
  { d: 'values', t: '比起被所有人认可，我更在意活得诚实。' },
  { d: 'values', t: '我会为重要的目标放弃一些短期享受。' },
  { d: 'values', t: '我希望自己的努力能对他人产生正面影响。' },
  { d: 'values', t: '我知道目前人生中最想守住的东西是什么。' },
  { d: 'values', t: '即使没有掌声，我也愿意完成真正重要的事。' },
  { d: 'values', t: '我会定期重新思考自己正在追求的目标。' },
  { d: 'values', t: '只要结果好看，过程怎样都无所谓。', r: true },
  { d: 'values', t: '我很少想过自己真正想过怎样的生活。', r: true },
  { d: 'creative', t: '我喜欢用文字、画面、音乐或动作表达自己。' },
  { d: 'creative', t: '我能把零散的灵感发展成一个完整的想法。' },
  { d: 'creative', t: '我会为日常生活加入一些属于自己的小设计。' },
  { d: 'creative', t: '看到好看的东西时，我会思考它为什么打动我。' },
  { d: 'creative', t: '我不介意自己的作品带有明显的个人风格。' },
  { d: 'creative', t: '面对限制条件，我反而容易想到有趣的解决方式。' },
  { d: 'creative', t: '我愿意把尚未成熟的想法先做出来看看。' },
  { d: 'creative', t: '我能从不同领域拼接出新的组合。' },
  { d: 'creative', t: '我认为创造力只属于天生有天赋的人。', r: true },
  { d: 'creative', t: '我通常不会把脑海里的想法表达出来。', r: true }
];

const profiles = [
  { id: 'moon-lighthouse', name: '月光灯塔型', scene: '01', tags: ['敏锐', '温柔', '洞察'], summary: '你像夜色里一盏不刺眼的灯，先看见情绪，再看见方向。你的安静不是退缩，而是一种很深的观察力。', strength: '你擅长听见弦外之音，也能在复杂关系里保留体谅。你不急着抢答案，却常常能说出最接近核心的那句话。', edge: '太习惯照顾气氛时，可能会把自己的需求调成静音。你的感受也值得被放在桌面上。', quote: '温柔不是把自己藏起来，而是带着自己的光，慢慢走近世界。', preferred: { explore: 4.1, execute: 3.1, social: 2.8, empathy: 4.8, sensitivity: 4.7, recovery: 3.3, decision: 3.7, boundary: 3.1, values: 4.4, creative: 4.0 } },
  { id: 'sun-station', name: '小太阳充电站型', scene: '02', tags: ['热情', '连接', '鼓舞'], summary: '你像一间永远亮着灯的充电站，愿意把好心情分给身边的人，也能把陌生场合变得有温度。', strength: '你拥有天然的感染力，能快速建立连接、推动气氛，让很多人重新找回行动的勇气。', edge: '别把“让大家开心”变成自己的长期任务。你不发光的时候，也一样值得被喜欢。', quote: '你不需要照亮所有人，给自己留一块温暖的电量。', preferred: { explore: 4.0, execute: 3.4, social: 4.8, empathy: 4.1, sensitivity: 3.4, recovery: 4.4, decision: 3.4, boundary: 2.8, values: 4.0, creative: 3.8 } },
  { id: 'kite-voyager', name: '风筝远航家型', scene: '03', tags: ['自由', '好奇', '勇敢'], summary: '你不太相信人生只有一条标准路线。风一来，你就想看看更远的地方，顺便带回一个新故事。', strength: '你的开放与适应力让你很容易在变化中发现机会，也能把陌生环境变成新的地图。', edge: '自由不是永远不落地。给重要的事一点持续的时间，灵感才会长出结果。', quote: '风不是命令，它只是提醒你：远方还没有被你看完。', preferred: { explore: 4.9, execute: 2.8, social: 3.9, empathy: 3.2, sensitivity: 3.3, recovery: 4.1, decision: 3.4, boundary: 3.8, values: 3.8, creative: 4.7 } },
  { id: 'rose-boundary', name: '玫瑰边界师型', scene: '04', tags: ['清醒', '分寸', '自持'], summary: '你有柔软的花瓣，也有清楚的刺。你愿意靠近别人，但不会轻易交出自己的方向盘。', strength: '你知道如何保护精力、表达拒绝，并在亲密和独立之间找到适合自己的距离。', edge: '过度自立时，别人可能看不见你也需要被接住。允许可信任的人走近一点。', quote: '真正的边界不是墙，是一扇知道什么时候打开的门。', preferred: { explore: 3.4, execute: 3.9, social: 3.0, empathy: 3.7, sensitivity: 3.8, recovery: 4.0, decision: 4.1, boundary: 4.9, values: 4.4, creative: 3.3 } },
  { id: 'cloud-architect', name: '云端建筑师型', scene: '05', tags: ['秩序', '想象', '专注'], summary: '你擅长把脑中的云朵搭成一座座可以进入的房子：有结构，也有想象留下的窗。', strength: '你能把抽象想法变成清晰路径，在专注的状态里完成高质量的创造和执行。', edge: '别等所有细节都完美才允许自己出发。半成品也可以是一座桥。', quote: '想象是云，行动是砖，你正在建一座只属于自己的房子。', preferred: { explore: 4.4, execute: 4.6, social: 2.9, empathy: 3.4, sensitivity: 3.5, recovery: 3.6, decision: 4.2, boundary: 4.0, values: 4.1, creative: 4.8 } },
  { id: 'ginkgo-guardian', name: '银杏守护者型', scene: '06', tags: ['可靠', '耐心', '长情'], summary: '你像一棵有年轮的树，愿意慢慢生长，也愿意为重要的人和事留出长久的位置。', strength: '你的稳定、责任感和耐心是稀缺的安全感，别人知道交给你的事会被认真对待。', edge: '守护不等于永远硬撑。把照顾自己也排进你的责任清单。', quote: '慢一点没有关系，年轮从来不是一天长成的。', preferred: { explore: 2.8, execute: 4.8, social: 2.7, empathy: 4.2, sensitivity: 3.5, recovery: 4.0, decision: 4.0, boundary: 3.6, values: 4.7, creative: 2.9 } },
  { id: 'midnight-scout', name: '午夜侦察员型', scene: '07', tags: ['冷静', '敏捷', '洞察'], summary: '你习惯在灯光之外观察全局，等看清路径之后，再用很精准的动作进入现场。', strength: '你能在信息复杂时保持判断，提前发现风险，也能为混乱的局面找到可行的出口。', edge: '一直处在侦察模式会很累。不是所有关系都需要先通过一场审查。', quote: '你可以看清黑夜，也可以允许自己偶尔不用保持警觉。', preferred: { explore: 3.6, execute: 4.0, social: 2.5, empathy: 3.0, sensitivity: 4.0, recovery: 3.3, decision: 4.8, boundary: 4.1, values: 3.9, creative: 3.6 } },
  { id: 'spark-lab', name: '火花实验室型', scene: '08', tags: ['灵感', '试验', '机敏'], summary: '你的脑内像一间不打烊的实验室，念头彼此碰撞，偶尔还会突然冒出一束漂亮的火花。', strength: '你敢于试错，善于跨界联想，常常能用别人没想到的方式解决问题。', edge: '让最亮的那一束火花获得持续关注，你的灵感才不会只停留在草稿纸上。', quote: '不是每个实验都要立刻成功，有些火花本来就是为了照亮下一步。', preferred: { explore: 4.8, execute: 3.0, social: 3.7, empathy: 3.3, sensitivity: 3.6, recovery: 4.0, decision: 3.7, boundary: 3.3, values: 3.5, creative: 4.9 } },
  { id: 'rain-poet', name: '雨幕诗人型', scene: '09', tags: ['细腻', '浪漫', '共鸣'], summary: '你能听见雨落在不同材质上的声音，也会为普通日子保留一小块浪漫的留白。', strength: '你的情绪感受力和审美让你拥有独特的表达，能把难以言说的部分翻译成别人看得懂的故事。', edge: '情绪很深时，不要只靠自己消化。说出来并不会削弱你的诗意。', quote: '敏感不是负担，它是你与世界连接时最精细的天线。', preferred: { explore: 4.2, execute: 2.9, social: 2.8, empathy: 4.5, sensitivity: 4.9, recovery: 2.9, decision: 3.1, boundary: 2.9, values: 4.2, creative: 4.9 } },
  { id: 'star-conductor', name: '星轨指挥家型', scene: '10', tags: ['目标', '组织', '推动'], summary: '你喜欢让星星各就各位，然后看着一件还不存在的事，逐步变成现实。', strength: '你有明确的方向感和推动力，能组织人、时间与资源，把愿景落成具体成果。', edge: '不是所有人都需要和你保持同样速度。放慢一点，关系会跟得更稳。', quote: '真正的指挥，不只是让乐章开始，也知道什么时候让每种声音被听见。', preferred: { explore: 3.6, execute: 4.9, social: 4.0, empathy: 3.3, sensitivity: 2.8, recovery: 4.2, decision: 4.6, boundary: 3.7, values: 4.0, creative: 3.8 } },
  { id: 'glass-tide', name: '玻璃海潮型', scene: '11', tags: ['深度', '韧性', '真实'], summary: '你看起来平静透明，内心却有潮汐一样的力量。你不喧哗，但一直在真实地感受和成长。', strength: '你有很强的自我觉察，能在复杂情绪中保留诚实，也能在低谷里一点点恢复自己的秩序。', edge: '别把坚强理解成独自承受。向外伸手，也是一种成熟的力量。', quote: '潮水会退，也会回来。你不必用一次低潮定义整片海。', preferred: { explore: 3.8, execute: 3.4, social: 2.4, empathy: 4.0, sensitivity: 4.8, recovery: 3.2, decision: 3.6, boundary: 3.8, values: 4.6, creative: 4.1 } },
  { id: 'chess-variant', name: '棋盘变奏家型', scene: '12', tags: ['灵活', '策略', '变通'], summary: '你不迷信唯一解。棋盘一旦变化，你就开始重新计算，并为局面写出另一种漂亮的走法。', strength: '你擅长转换视角、拆解问题和临场应变，在变化里往往比在固定答案里更自在。', edge: '偶尔也可以停止优化，直接享受已经走到这里的自己。', quote: '人生不是只能走一条线，你的每一次转弯都在创造地图。', preferred: { explore: 4.6, execute: 3.7, social: 3.5, empathy: 3.4, sensitivity: 3.2, recovery: 4.5, decision: 4.7, boundary: 3.7, values: 3.9, creative: 4.5 } }
];

const profileInsights = {
  'moon-lighthouse': { pattern: '你先感受，再判断，最后才行动。细节会帮你建立安全感，也让你能看见别人忽略的暗线。', relationship: '你在关系里重视诚实和情绪上的互相照看。比起热闹，你更需要几个可以安静相处的人。', scene: '安静、有审美、允许深度思考的环境；适合内容、研究、咨询、创作和需要倾听的工作。', action: '今天把一个真实的感受说给可信任的人听，不用解释得很完整。' },
  'sun-station': { pattern: '你会通过连接获得动力，越是有互动、有反馈，越容易进入状态。你的情绪会成为周围人的天气。', relationship: '你表达爱意直接而慷慨，习惯主动照顾气氛。记得观察对方是否也在照顾你，而不是只享受你的能量。', scene: '有伙伴、有现场感、允许表达和快速反馈的环境；适合社群、教育、品牌、销售和团队协作。', action: '今天拒绝一次“必须让所有人开心”的任务，给自己留一格电量。' },
  'kite-voyager': { pattern: '你通过新鲜感启动自己，先走出去，答案往往在路上变得清晰。变化对你来说不是干扰，而是燃料。', relationship: '你喜欢轻盈、坦诚、有空间的关系。真正能留住你的人，不会用控制换安全感。', scene: '有自主权、可以探索、结果不止一种的环境；适合旅行、策划、创新、跨界和项目型工作。', action: '从一个想了很久的新尝试里，完成最小的第一步，先开始，不急着证明。' },
  'rose-boundary': { pattern: '你会先确认自己的边界，再决定要投入多少。你不是冷淡，而是很清楚精力需要被认真使用。', relationship: '你重视分寸和稳定的尊重，愿意深交但不接受被消耗。关系里直接说“不”会让你更自由。', scene: '规则清楚、价值观稳定、尊重个人空间的环境；适合管理、法律、专业服务、设计和独立工作。', action: '把一个让你不舒服的请求改写成一句清楚、礼貌、无需解释过多的拒绝。' },
  'cloud-architect': { pattern: '你会把混乱拆成结构，再用想象把结构变得有趣。专注是你的隐形超能力。', relationship: '你表达在意的方式常常是解决问题、记住细节和默默安排。也可以偶尔直接说一句“我想你了”。', scene: '需要深度专注、结构设计和审美判断的环境；适合产品、建筑、写作、编程、策划和视觉创作。', action: '把一个未完成的想法做成粗糙版本，允许它先不完美地存在。' },
  'ginkgo-guardian': { pattern: '你相信长期积累和可靠行动，稳定推进会让你越来越有力量。你不急，但很少真正停下。', relationship: '你是关系里的定心丸，会用持续出现表达在乎。别让“我能扛”变成别人默认可以依赖你的理由。', scene: '节奏稳定、目标清楚、能看见长期价值的环境；适合运营、项目、财务、护理、教育和长期建设。', action: '今天把一项本来想自己承担的事分给别人，看看被支持是什么感觉。' },
  'midnight-scout': { pattern: '你先搜集信号，再建立判断，最后用精准的动作解决问题。谨慎让你少走弯路，也让你不容易被表象带走。', relationship: '你需要时间确认信任，一旦认定就很可靠。适当暴露一点“不确定”，会让别人更容易靠近你。', scene: '信息密度高、需要判断风险和独立思考的环境；适合研究、技术、审计、策略、安全和分析工作。', action: '今天做一件不需要提前查完所有资料的事，练习给未知留一点位置。' },
  'spark-lab': { pattern: '你的动力来自试验和碰撞，脑内常常同时运行好几条可能性。你需要的是一个可以先做再改的出口。', relationship: '你喜欢有趣、坦白、能一起成长的人。关系太僵硬时，你会本能地寻找新的空气。', scene: '容许试错、鼓励跨界、成果可以快速迭代的环境；适合创意、广告、产品、媒体和创新团队。', action: '从所有灵感里只选一个，给它 25 分钟专注时间，不跳去开新窗口。' },
  'rain-poet': { pattern: '你通过感受和联想理解世界，细腻的接收力让普通场景也有层次。情绪是你的信息，不是你的敌人。', relationship: '你在关系里渴望深度和共鸣，愿意记住对方的细节。请把自己的需要也写进这段关系的剧本。', scene: '有表达空间、审美氛围和情绪诚实的环境；适合写作、影像、艺术、心理、文化和内容创作。', action: '把今天最强烈的一个感受写成三句话，不评价它，只给它一个名字。' },
  'star-conductor': { pattern: '你会把愿景拆成节奏、角色和下一步，然后推动事情向前。你擅长让分散的力量汇成一首歌。', relationship: '你表达关心常常是帮对方规划、提供资源和解决问题。亲近的人有时更需要被听见，而不是被安排。', scene: '目标明确、需要组织协作和持续推进的环境；适合管理、创业、项目、运营、制作和团队领导。', action: '今天在一次讨论里先问一个开放问题，再给方案，让别人的声音先出现。' },
  'glass-tide': { pattern: '你外表平静，内在处理着很深的潮汐。你会把经历沉淀成理解，再用更真实的方式重新出发。', relationship: '你珍惜少而深的连接，不喜欢表面的热络。主动说出“我现在需要陪伴”，会比等待别人猜到更有效。', scene: '有安全感、允许深度、重视真实价值的环境；适合研究、文字、助人、艺术、教育和长期项目。', action: '今天为自己安排一段不带产出的休息，把恢复当成日程的一部分。' },
  'chess-variant': { pattern: '你习惯同时看几步，变化出现时不会只抱住原计划，而是迅速重排资源和策略。', relationship: '你喜欢聪明、松弛、有共同成长感的关系。过度分析会让简单的喜欢变复杂，记得也直接感受。', scene: '问题开放、路径多元、需要临场调整的环境；适合咨询、策略、产品、谈判、创业和复杂项目。', action: '今天选一个方案后暂时停止比较，用行动验证它，而不是继续寻找理论上的最优解。' }
};

const scaleLabels = ['完全不像我', '不太像我', '有一点像', '比较像我', '非常像我'];
const state = { currentView: 'home', session: [], answers: [], index: 0 };
const $ = (id) => document.getElementById(id);
const views = ['home', 'test', 'result', 'gallery'];

function showView(name) {
  views.forEach((id) => {
    const node = $(id);
    const active = id === name;
    node.hidden = !active;
    node.classList.toggle('is-active', active);
  });
  state.currentView = name;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createSession() {
  const byDimension = Object.keys(dimensions).reduce((map, key) => { map[key] = []; return map; }, {});
  questions.forEach((question, index) => byDimension[question.d].push(index));
  const dimensionOrder = shuffled(Object.keys(dimensions));
  const selected = [];
  dimensionOrder.forEach((dimension, position) => {
    const amount = position < 5 ? 2 : 1;
    selected.push(...shuffled(byDimension[dimension]).slice(0, amount));
  });
  state.session = shuffled(selected).slice(0, 15);
  state.answers = Array(15).fill(null);
  state.index = 0;
}

function renderQuestion() {
  const question = questions[state.session[state.index]];
  const number = String(state.index + 1).padStart(2, '0');
  $('questionCount').textContent = `${number} / 15`;
  $('questionIndex').textContent = `Q${number}`;
  $('questionDimension').textContent = `${dimensions[question.d]} / INNER CINEMA`;
  $('questionText').textContent = question.t;
  $('progressBar').style.width = `${((state.index) / 15) * 100}%`;
  $('backButton').disabled = state.index === 0;
  const selected = state.answers[state.index];
  $('answerList').innerHTML = '';
  scaleLabels.forEach((label, value) => {
    const button = document.createElement('button');
    button.className = `answer-button${selected === value + 1 ? ' is-selected' : ''}`;
    button.type = 'button';
    button.setAttribute('role', 'radio');
    button.setAttribute('aria-checked', selected === value + 1 ? 'true' : 'false');
    button.textContent = label;
    button.addEventListener('click', () => chooseAnswer(value + 1));
    $('answerList').appendChild(button);
  });
}

function chooseAnswer(value) {
  state.answers[state.index] = value;
  if (state.index < 14) {
    state.index += 1;
    renderQuestion();
  } else {
    $('progressBar').style.width = '100%';
    renderResult();
  }
}

function calculateScores() {
  const totals = Object.keys(dimensions).reduce((map, key) => { map[key] = { total: 0, count: 0 }; return map; }, {});
  state.session.forEach((questionIndex, index) => {
    const question = questions[questionIndex];
    const answer = question.r ? 6 - state.answers[index] : state.answers[index];
    totals[question.d].total += answer;
    totals[question.d].count += 1;
  });
  return Object.keys(dimensions).reduce((scores, key) => {
    scores[key] = totals[key].count ? totals[key].total / totals[key].count : 3;
    return scores;
  }, {});
}

function pickProfile(scores) {
  return profiles.map((profile) => {
    const distance = Object.keys(dimensions).reduce((sum, key) => sum + ((scores[key] - profile.preferred[key]) ** 2), 0);
    return { profile, distance };
  }).sort((a, b) => a.distance - b.distance)[0].profile;
}

function renderResult() {
  const scores = calculateScores();
  const profile = pickProfile(scores);
  $('resultName').textContent = profile.name;
  $('resultSummary').textContent = profile.summary;
  $('resultStrength').textContent = profile.strength;
  $('resultEdge').textContent = profile.edge;
  $('resultQuote').textContent = profile.quote;
  const insight = profileInsights[profile.id];
  $('resultPattern').textContent = insight.pattern;
  $('resultRelationship').textContent = insight.relationship;
  $('resultSceneText').textContent = insight.scene;
  $('resultAction').textContent = insight.action;
  $('resultScene').textContent = profile.scene;
  $('resultPortrait').src = `assets/${profile.id}.svg`;
  $('resultPortrait').alt = `${profile.name} 2D动漫人物`;
  $('resultTags').innerHTML = profile.tags.map((tag) => `<span class="tag">${tag}</span>`).join('');
  const topScores = Object.entries(scores).sort((a, b) => b[1] - a[1]).slice(0, 5);
  $('scoreList').innerHTML = topScores.map(([key, value]) => `<div class="score-item"><label>${dimensions[key]}</label><div class="score-bar"><span style="width:${value / 5 * 100}%"></span></div><strong class="score-value">${value.toFixed(1)} / 5</strong></div>`).join('');
  state.lastProfile = profile;
  showView('result');
}

function populateGallery() {
  $('galleryGrid').innerHTML = profiles.map((profile) => `<article class="gallery-item"><img class="gallery-image" src="assets/${profile.id}.svg" alt="${profile.name} 2D动漫人物" loading="lazy"><div class="gallery-meta"><strong>${profile.name}</strong><span>SCENE ${profile.scene}</span></div></article>`).join('');
}

function startTest() { createSession(); renderQuestion(); showView('test'); }
function copyResult() {
  const profile = state.lastProfile;
  const text = `我在「心象放映室」测出的结果是：${profile.name}。${profile.summary}`;
  if (navigator.share) navigator.share({ title: '我的心象结果', text, url: window.location.href }).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { $('shareStatus').textContent = '结果文案已复制，可以发给朋友了。'; });
  else $('shareStatus').textContent = text;
}

$('startButton').addEventListener('click', startTest);
$('dialogStartButton').addEventListener('click', () => { $('infoDialog').close(); startTest(); });
$('galleryButton').addEventListener('click', () => { populateGallery(); showView('gallery'); });
$('galleryBackButton').addEventListener('click', () => showView('home'));
$('retryButton').addEventListener('click', startTest);
$('shareButton').addEventListener('click', copyResult);
$('quitButton').addEventListener('click', () => showView('home'));
$('backButton').addEventListener('click', () => { if (state.index > 0) { state.index -= 1; renderQuestion(); } });
$('introButton').addEventListener('click', () => $('infoDialog').showModal());
$('dialogClose').addEventListener('click', () => $('infoDialog').close());
$('infoDialog').addEventListener('click', (event) => { if (event.target === $('infoDialog')) $('infoDialog').close(); });
populateGallery();
