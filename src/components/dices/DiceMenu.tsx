import { Add } from '@mui/icons-material';
import { Box, IconButton, Tooltip } from '@mui/material';
import { useAtomValue } from 'jotai';
import { AnimatePresence, motion, MotionStyle, useDragControls } from 'motion/react';
import React, { useRef, useState } from 'react';
import { ShowDiceMenuAtom } from '../character-image/atoms';
import { enqueueCustomSnackbar } from '../notistack-snack';
import { D10Icon, D12Icon, D20Icon, D4Icon, D6Icon, D8Icon } from './icons';
import { buttonSx, iconSx, motionBoxSx, motionDivStyles } from './styles';
import { FloatingRadialMenuProps } from './types';
import { rollDice } from './utils';

const defaultItems = [
  {
    icon: <D20Icon fontSize="large" />,
    label: 'Roll a D20',
    onClick: () =>
      enqueueCustomSnackbar('You rolled ' + rollDice('d20'), {
        icon: <D20Icon fontSize="large" sx={{ mr: 2 }} />,
      }),
  },
  {
    icon: <D12Icon fontSize={'large'} />,
    label: 'Roll a D12',
    onClick: () =>
      enqueueCustomSnackbar('You rolled ' + rollDice('d12'), {
        icon: <D12Icon fontSize="large" sx={{ mr: 2 }} />,
      }),
  },
  {
    icon: <D10Icon fontSize={'large'} />,
    label: 'Roll a D10',
    onClick: () =>
      enqueueCustomSnackbar('You rolled ' + rollDice('d10'), {
        icon: <D10Icon fontSize="large" sx={{ mr: 2 }} />,
      }),
  },
  {
    icon: <D8Icon fontSize={'large'} />,
    label: 'Roll a D8',
    onClick: () =>
      enqueueCustomSnackbar('You rolled ' + rollDice('d8'), {
        icon: <D8Icon fontSize="large" sx={{ mr: 2 }} />,
      }),
  },
  {
    icon: <D6Icon fontSize={'large'} />,
    label: 'Roll a D6',
    onClick: () =>
      enqueueCustomSnackbar('You rolled ' + rollDice('d6'), {
        icon: <D6Icon fontSize="large" sx={{ mr: 2 }} />,
      }),
  },
  {
    icon: <D4Icon fontSize={'large'} />,
    label: 'Roll a D4',
    onClick: () =>
      enqueueCustomSnackbar('You rolled ' + rollDice('d4'), {
        icon: <D4Icon fontSize="large" sx={{ mr: 2 }} />,
      }),
  },
];

export const DiceMenu = ({ items = defaultItems }: FloatingRadialMenuProps) => {
  const [open, setOpen] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();
  const showDiceMenu = useAtomValue(ShowDiceMenuAtom);

  const radius = 65;

  return (
    <Box
      ref={constraintsRef}
      sx={{
        display: showDiceMenu ? 'block' : 'none',
        position: 'fixed',
        inset: 0,
        zIndex: (theme) => theme.zIndex.tooltip,
        pointerEvents: 'none',
      }}
    >
      <motion.div
        drag
        dragListener={false}
        dragControls={dragControls}
        dragConstraints={constraintsRef}
        dragElastic={0.1}
        dragMomentum
        dragTransition={{
          power: 0.15,
          timeConstant: 150,
          bounceStiffness: 600,
          bounceDamping: 30,
        }}
        style={motionDivStyles as MotionStyle}
        whileDrag={{
          scale: 1.08,
        }}
      >
        <AnimatePresence>
          {open &&
            items.map((item, index) => {
              const angle = (index / items.length) * Math.PI * 2 - Math.PI / 2;

              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.div
                  key={item.label}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{ x, y, scale: 1, opacity: 1 }}
                  exit={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 22,
                    delay: index * 0.035,
                  }}
                  style={motionBoxSx as MotionStyle}
                >
                  <Tooltip title={item.label}>
                    <IconButton
                      sx={buttonSx}
                      onClick={() => {
                        item.onClick();
                        // setOpen(false);
                      }}
                    >
                      {item.icon}
                    </IconButton>
                  </Tooltip>
                </motion.div>
              );
            })}
        </AnimatePresence>

        <IconButton
          sx={{
            ...buttonSx,
            ...iconSx,
            ...{ opacity: open ? 1 : 0.7 },
          }}
          onPointerDown={(event) => dragControls.start(event)}
          onClick={() => setOpen((value) => !value)}
        >
          <motion.div animate={{ rotate: open ? 45 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }}>
            <Add
              sx={{
                fontSize: 24,
                display: 'block',
              }}
            />
          </motion.div>
        </IconButton>
      </motion.div>
    </Box>
  );
};
