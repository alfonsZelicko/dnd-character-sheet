import { SxProps, Theme } from '@mui/material';
import { Property } from 'csstype';
import { MainColor, MainContentColor } from './colors';

export const ellipsisWrapper: SxProps = {
  textOverflow: 'ellipsis',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
};

export const dottedBorder: Property.Border = `1px dotted color-mix(in srgb, ${MainColor} 50%, transparent)`;

export const mergedPaperListSx = (): SxProps<Theme> => ({
  '& .paperItem': {
    borderRadius: 0,
  },
  '& .paperItem:first-of-type': (theme: Theme) => ({
    borderTopLeftRadius: theme.shape.borderRadius,
    borderTopRightRadius: theme.shape.borderRadius,
  }),
  '& .paperItem:last-of-type': (theme: Theme) => ({
    borderBottomLeftRadius: theme.shape.borderRadius,
    borderBottomRightRadius: theme.shape.borderRadius,
  }),
});

export const mergeSx = (...sxProps: (SxProps<Theme> | undefined)[]): SxProps<Theme> =>
  (sxProps || [])
    ?.filter(Boolean)
    .reduce((acc: SxProps<Theme>[], sx) => [...acc, ...(Array.isArray(sx) ? sx : [sx])], []) as SxProps<Theme>;

export const scrollBackgroundSx = {
  backgroundColor: MainContentColor,
  // backgroundImage: `url(${appBg})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center top',
  backgroundAttachment: 'fixed',
  backgroundRepeat: 'no-repeat',
  minHeight: '100dvh',
};
