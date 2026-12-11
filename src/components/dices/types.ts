import { ReactNode } from 'react';

export type MenuItem = {
  icon: ReactNode;
  label: string;
  onClick: () => void;
};

export type FloatingRadialMenuProps = {
  items?: MenuItem[];
};
