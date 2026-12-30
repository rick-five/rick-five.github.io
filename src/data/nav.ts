export type NavItem = {
  key: string;
  label: string;
  path: string;
  index: number;
};

export const NAV_ITEMS: NavItem[] = [
  { key: 'workbench', label: '工作台', path: '/workbench', index: 1 },
  { key: 'projects', label: '项目工坊', path: '/projects', index: 2 },
  { key: 'research', label: '研究实验', path: '/research', index: 3 },
  { key: 'opensource', label: '开源协作', path: '/opensource', index: 4 },
  { key: 'logs', label: '开发日志', path: '/logs', index: 5 },
];
