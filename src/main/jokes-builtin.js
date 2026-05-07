// 内置冷笑话库
// 分类: homophonic(谐音梗) / nonsensical(无厘头逻辑) / workplace(职场冷幽默)

const JOKE_CATEGORIES = {
  homophonic: '谐音梗',
  nonsensical: '无厘头逻辑',
  workplace: '职场冷幽默'
};

const BUILT_IN_JOKES = [
  // ===== 谐音梗 =====
  { id: 'builtin-001', text: '为什么程序员总分不清万圣节和圣诞节？因为 Oct 31 == Dec 25。', category: 'homophonic' },
  { id: 'builtin-002', text: '我问我的朋友："你喜欢干什么？"他说："我喜欢打游戏。"我说："打游戏？那你为什么不打游十一？"', category: 'homophonic' },
  { id: 'builtin-003', text: '为什么数学书总是很忧郁？因为它有太多的问题（problem）。', category: 'homophonic' },
  { id: 'builtin-004', text: 'Java 和 JavaScript 的区别，就像雷锋和雷峰塔的区别。', category: 'homophonic' },
  { id: 'builtin-005', text: '一只小熊走山路，走着走着它说："我好累啊。"路说："我才是路。"', category: 'homophonic' },
  { id: 'builtin-006', text: '面试官问："你有什么特长？"我说："我腿特长。"', category: 'homophonic' },
  { id: 'builtin-007', text: '为什么饼干总是很伤心？因为它的核心是碎的（cookie）。', category: 'homophonic' },
  { id: 'builtin-008', text: '小明说："我有一个梦想。"老师说："说英文。"小明说："I have a dream。"老师说："我是让你说英文含义。"', category: 'homophonic' },
  { id: 'builtin-009', text: '老板说："这个项目要加班。"我说："好的老板，我先去拿个快递。"老板说："什么快递？"我说："加班（假班）的快递。"', category: 'homophonic' },
  { id: 'builtin-010', text: '为什么前端工程师总是迷路？因为他们总是找不到 root。', category: 'homophonic' },
  { id: 'builtin-011', text: '蚊子对苍蝇说："你叮够了吗？"苍蝇说："叮够了，你呢？"蚊子说："我也叮够了，我们走吧。"', category: 'homophonic' },
  { id: 'builtin-012', text: '为什么坦克总是单身？因为它太刚了（钢）。', category: 'homophonic' },
  { id: 'builtin-013', text: '一个包子走在路上，饿了就把自己吃了。', category: 'homophonic' },
  { id: 'builtin-014', text: "老师：小明，用「况且」造句。小明：一列火车开过来，况且况且况且……", category: 'homophonic' },
  { id: 'builtin-015', text: '为什么雪糕总是被欺负？因为它很怂（松）。', category: 'homophonic' },
  { id: 'builtin-016', text: '我问木鱼："你为什么不说话？"木鱼说："因为我被敲傻了。"', category: 'homophonic' },
  { id: 'builtin-017', text: '为什么光速是最快的？因为一旦被追上，它就不是光速了。', category: 'homophonic' },

  // ===== 无厘头逻辑 =====
  { id: 'builtin-018', text: '如果西红柿是水果，那么番茄酱就是果酱。', category: 'nonsensical' },
  { id: 'builtin-019', text: '我买了一盆含羞草，结果它一个星期都不动。我查了一下，原来它只是害羞。', category: 'nonsensical' },
  { id: 'builtin-020', text: '既然吃了饭也会饿，为什么不直接吃筷子呢？至少筷子不会过期。', category: 'nonsensical' },
  { id: 'builtin-021', text: '月亮白天不出来，是因为它上夜班。', category: 'nonsensical' },
  { id: 'builtin-022', text: '如果把面包放进烤箱，它就会变成面包。这是废话，但这是真的。', category: 'nonsensical' },
  { id: 'builtin-023', text: '我试图倒立着吃饭，结果发现重力并不同意我的想法。', category: 'nonsensical' },
  { id: 'builtin-024', text: '为什么1+1=2？因为如果1+1=3的话，那2会很尴尬。', category: 'nonsensical' },
  { id: 'builtin-025', text: '如果可以穿越回到昨天，那明天就可以穿越到今天。所以未来的人可能正在我们身边逛街。', category: 'nonsensical' },
  { id: 'builtin-026', text: '你把马桶称为"椅子"的话，上厕所就变成了"坐下来思考"的高级行为。', category: 'nonsensical' },
  { id: 'builtin-027', text: '既然冰箱是用来保持食物冷的，那把冰箱门打开，整个房间会不会变冷？会，只是冰箱会更努力地工作。', category: 'nonsensical' },
  { id: 'builtin-028', text: '如果一个人有两只左手，那他买手套的时候就可以买两只左手套。这样左手套就不会觉得孤独。', category: 'nonsensical' },
  { id: 'builtin-029', text: '睡眠是免费的，但你需要付费买一个闹钟来结束它。', category: 'nonsensical' },
  { id: 'builtin-030', text: '人饿了要吃饭，手机没电了要充电。但手机不能吃饭，所以人不应该给手机吃饭。', category: 'nonsensical' },
  { id: 'builtin-031', text: '如果"无聊"是一种颜色，那它肯定是灰色偏白的条纹。因为我就是这么觉得的。', category: 'nonsensical' },
  { id: 'builtin-032', text: '既然水能载舟亦能覆舟，那我要是坐在一个碗里，水是不是也能把我推翻？', category: 'nonsensical' },
  { id: 'builtin-033', text: '打字的时候，空格键是使用最多的键。这说明我们的人生大部分都是空白。', category: 'nonsensical' },
  { id: 'builtin-034', text: '如果把所有"对不起"换成"谢谢"，生活会不会变得更美好？比如撞到人说"谢谢"，对方可能会愣住。', category: 'nonsensical' },

  // ===== 职场冷幽默 =====
  { id: 'builtin-035', text: '老板说："我们要提高工作效率。"于是我减少了吃饭时间。效率没变，但我更饿了。', category: 'workplace' },
  { id: 'builtin-036', text: '产品经理说这个需求很简单。我看了看日历，发现他说的"简单"大概需要在火星上完成。', category: 'workplace' },
  { id: 'builtin-037', text: '我的代码跑起来了。它朝着 bug 的方向跑得飞快。', category: 'workplace' },
  { id: 'builtin-038', text: '程序员最讨厌的两件事：别人不写注释，和自己写注释。', category: 'workplace' },
  { id: 'builtin-039', text: '测试工程师走进一个酒吧，点了一杯酒。然后点了一杯啤酒。然后点了一杯咖啡。然后点了一杯水。然后酒吧爆炸了。', category: 'workplace' },
  { id: 'builtin-040', text: '上线前的最后一天，代码突然不跑了。我说："你昨天不是好好的吗？"代码说："你昨天也没摸我。', category: 'workplace' },
  { id: 'builtin-041', text: '产品经理给了一个需求，我没看懂，问他能不能画个图。他说：不用画，你按我的意思做就行。我问：那你的意思是？他说：我要是知道我还找你。', category: 'workplace' },
  { id: 'builtin-042', text: '客户说这个功能很急。我问多急。他说下周要。我问下周几。他说下周一是第一季度规划会。我看了看日历，下周一是 1 月 1 日。', category: 'workplace' },
  { id: 'builtin-043', text: '我的代码运行了 72 小时，生成了一个 bug 列表。列表第一行写着：你为什么要花 72 小时来发现你 72 小时前的错误。', category: 'workplace' },
  { id: 'builtin-044', text: '产品总监说："我们要做减法，保持产品简洁。"然后让加了三个新功能和一个第三方登录。', category: 'workplace' },
  { id: 'builtin-045', text: '前端说这个效果做不了。后端说这个查询不能优化。产品说我不管，我就要。项目经理说：好，下个迭代。下个迭代来了，项目经理离职了。', category: 'workplace' },
  { id: 'builtin-046', text: '面试官："你对加班怎么看？"我："我一般坐着看，有时候站着看。"', category: 'workplace' },
  { id: 'builtin-047', text: '同事问我为什么总是戴耳机。我说为了假装在开会，这样老板就不会来找我。同事说这是个好主意。第二天全部门都戴上了耳机。', category: 'workplace' },
  { id: 'builtin-048', text: '老板让我们畅所欲言，说要倾听每个人的想法。我信了，提了两个建议。第三天人资找我谈话。', category: 'workplace' },
  { id: 'builtin-049', text: '程序员最浪漫的情话：你是我代码里唯一不会报错的 try-catch。', category: 'workplace' },
  { id: 'builtin-050', text: '产品经理说这个新功能对标竞品。我看了一眼竞品，他们没有这个功能。产品经理说：对，所以我们要领先。', category: 'workplace' },
  { id: 'builtin-051', text: '运营同事说："就改一个文案，很简单吧？"我说："嗯，简单。"半小时后我发现这个文案影响了所有的模板、邮件和推送通知。', category: 'workplace' },
  { id: 'builtin-052', text: '设计稿给了 8px 圆角。代码里写了 border-radius: 8px。评审时说不够圆润。改成 12px 后，说是这个味儿。但这个味儿就是多了 4px。', category: 'workplace' },
];

module.exports = { BUILT_IN_JOKES, JOKE_CATEGORIES };
