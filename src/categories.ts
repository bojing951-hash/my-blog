export const categoryGroups = [
  ['个人记录', '交易日志', '投研思考'],
  ['读书笔记·口述原文', '读书笔记·整理版'],
] as const;

export const categoryNames = [...categoryGroups[0], ...categoryGroups[1]] as const;

export const descriptions: Record<typeof categoryNames[number], string> = {
  '个人记录': '记录个人成长、生活、随笔',
  '交易日志': '记录交易和复盘',
  '投研思考': '关于投资研究的免费思考和观点',
  '读书笔记·口述原文': '边读边说，保留当时的用词、重复和思路的转折。',
  '读书笔记·整理版': '把同一期口述按主题整理，方便回看要点和例子。',
};
