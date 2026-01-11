import type { TreeNode } from '../components/tree-view/types';

export const mockTreeData: TreeNode[] = [
  {
    id: 'root-1',
    name: 'Documents',
    level: 0,
    isExpanded: false,
    children: [
      {
        id: 'child-1-1',
        name: 'Work',
        level: 1,
        isExpanded: false,
        parentId: 'root-1',
        children: [
          {
            id: 'child-1-1-1',
            name: 'Projects',
            level: 2,
            isExpanded: false,
            parentId: 'child-1-1',
          },
          {
            id: 'child-1-1-2',
            name: 'Reports',
            level: 2,
            isExpanded: false,
            parentId: 'child-1-1',
          },
        ],
      },
      {
        id: 'child-1-2',
        name: 'Personal',
        level: 1,
        isExpanded: false,
        parentId: 'root-1',
      },
    ],
  },
  {
    id: 'root-2',
    name: 'Pictures',
    level: 0,
    isExpanded: false,
    children: [
      {
        id: 'child-2-1',
        name: 'Vacation',
        level: 1,
        isExpanded: false,
        parentId: 'root-2',
      },
      {
        id: 'child-2-2',
        name: 'Family',
        level: 1,
        isExpanded: false,
        parentId: 'root-2',
      },
    ],
  },
  {
    id: 'root-3',
    name: 'Music',
    level: 0,
    isExpanded: false,
  },
];
