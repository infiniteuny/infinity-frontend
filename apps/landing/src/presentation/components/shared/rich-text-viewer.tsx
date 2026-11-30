'use client';

import { Box, Typography } from '@mui/material';
import { getRichTextContentSx, renderTiptapReactElement } from '@app/utils';
import { hasRichTextContent, parseTiptapContent } from '@infiniteuny/infinity-utils';

type Props = {
  value: string | null | undefined;
  emptyText?: string;
};

export function RichTextViewer({ value, emptyText = '-' }: Props) {
  if (!hasRichTextContent(value)) {
    return (
      <Typography
        variant="body1"
        component="p"
        className="text-(--m3-palette-onSurfaceVariant-main)"
      >
        {emptyText}
      </Typography>
    );
  }

  const parsed = parseTiptapContent(value);
  const rendered = renderTiptapReactElement(parsed.doc);

  if (rendered === null) {
    return (
      <Typography
        variant="body1"
        component="p"
        className="leading-relaxed whitespace-pre-line text-(--m3-palette-onSurface-main)"
      >
        {value}
      </Typography>
    );
  }

  return (
    <Box sx={getRichTextContentSx} className="text-base">
      {rendered}
    </Box>
  );
}
