import { ReactNode } from 'react';

declare module 'notistack' {
  interface VariantOverrides {
    custom: true;
  }

  interface OptionsObjectMap {
    custom: {
      icon: ReactNode;
    };
  }
}
