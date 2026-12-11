import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import type { SxProps, Theme } from '@mui/material';
import { Box, IconButton, Typography } from '@mui/material';
import { useAtom, useAtomValue, WritableAtom } from 'jotai';
import React, { useEffect, useRef, useState } from 'react';

import imageMask from '../../assets/character-image-mask.png';
import { mergeSx } from '../../utils';
import { ApplyCharaPicMaskAtom } from './atoms';

const DEFAULT_MAX_SIZE_MB = 1;
const MAX_DIMENSION = 1200;
const COMPRESSION_QUALITY = 0.78;

const DEFAULT_PREVIEW_SX: SxProps<Theme> = {
  height: '380px',
};

interface ImagePreviewProps {
  atom: WritableAtom<any, [any], any>;
  applyMaskOverride?: boolean;
  maxSizeMB?: number;
  storeAsBlob?: boolean;
  showDeleteButtonOnHover?: boolean;
  sx?: SxProps<Theme>;
  onError?: (reason: 'invalid_file' | 'too_large' | 'process_failed') => void;
}

const isImageFile = (file: File) => file.type.startsWith('image/');
const isOverMaxSize = (file: File, maxSizeMB: number) => file.size > maxSizeMB * 1024 * 1024;

const blobToDataUrl = (blob: Blob): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

const canvasToCompressedBlob = (canvas: HTMLCanvasElement, quality: number): Promise<Blob | null> =>
  new Promise((resolve) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
          return;
        }
        canvas.toBlob(resolve, 'image/jpeg', quality);
      },
      'image/webp',
      quality
    );
  });

export const ImagePreview = ({
  atom: imageAtom,
  maxSizeMB = DEFAULT_MAX_SIZE_MB,
  storeAsBlob = true,
  showDeleteButtonOnHover = false,
  sx,
  applyMaskOverride = true,
  onError,
}: ImagePreviewProps) => {
  const [image, setImage] = useAtom(imageAtom);
  const applyMask = useAtomValue(ApplyCharaPicMaskAtom);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!image) {
      setImageUrl(null);
      return;
    }

    if (typeof image === 'string') {
      setImageUrl(image);
      return;
    }

    if (!(image instanceof Blob)) {
      setImageUrl(null);
      setImage(null);
      return;
    }

    const url = URL.createObjectURL(image);
    setImageUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [image, setImage]);

  const handleFile = async (file?: File) => {
    if (!file) return;
    if (!isImageFile(file)) {
      onError?.('invalid_file');
      return;
    }
    if (isOverMaxSize(file, maxSizeMB)) {
      onError?.('too_large');
      return;
    }

    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();

      const compressed = await canvasToCompressedBlob(canvas, COMPRESSION_QUALITY);
      if (!compressed) {
        onError?.('process_failed');
        return;
      }

      if (storeAsBlob) {
        setImage(compressed);
        return;
      }

      setImage(await blobToDataUrl(compressed));
    } catch {
      onError?.('process_failed');
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    handleFile(event.dataTransfer.files[0]);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
    event.target.value = '';
  };

  const handleDelete = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setImage(null);
  };

  return (
    <Box
      onClick={() => fileInputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={(event) => event.preventDefault()}
      sx={mergeSx(
        {
          ...DEFAULT_PREVIEW_SX,
          aspectRatio: '336 / 380',
          backgroundImage: imageUrl ? `url(${imageUrl})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          display: 'flex',
          position: 'relative',
          cursor: 'pointer',
          '&:hover .MuiIconButton-root': { opacity: 1 },
          alignItems: 'center',
          justifyContent: 'center',
          ...(applyMask &&
            applyMaskOverride && {
              mask: `url(${imageMask}) no-repeat center / 100% 100%`,
              WebkitMask: `url(${imageMask}) no-repeat center / 100% 100%`,
            }),
        },
        sx
      )}
    >
      <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handleFileChange} />

      {!image && (
        <Typography
          variant="body1"
          sx={{
            '&:hover': { textDecoration: 'underline' },
            textAlign: 'center',
          }}
        >
          Drop character portrait here
        </Typography>
      )}
      {image && showDeleteButtonOnHover && (
        <IconButton
          aria-label="Delete character portrait"
          onClick={handleDelete}
          sx={{
            position: 'absolute',
            bottom: 12,
            left: '50%',
            transform: 'translateX(-50%)',
            color: 'common.white',
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            opacity: 0,
            transition: 'opacity 150ms ease-in-out',
            '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.8)' },
            '&:focus-visible': { opacity: 1 },
          }}
        >
          <DeleteOutlineIcon />
        </IconButton>
      )}
    </Box>
  );
};
