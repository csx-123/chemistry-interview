export const REGION_MODES = [
  {
    region: '厦门',
    label: '厦门模式',
    prepareDurations: [30],
    lessonDurations: [10, 15],
    defenseDurations: [5],
    focus: '表达结构、实验规范、时间控制',
    notes: ['当前为本地 Mock 配置，后续可按公开公告更新。', '地区差异集中在配置中维护，不写死到页面逻辑。']
  },
  {
    region: '漳州',
    label: '漳州模式',
    prepareDurations: [30],
    lessonDurations: [10, 15],
    defenseDurations: [5],
    focus: '学科素养、教学引导、答辩应变',
    notes: ['当前为本地 Mock 配置，后续可按公开公告更新。', '保持可编辑配置，避免把未核实政策写成固定规则。']
  }
]

export const DEFAULT_REGION_MODE = '厦门'
