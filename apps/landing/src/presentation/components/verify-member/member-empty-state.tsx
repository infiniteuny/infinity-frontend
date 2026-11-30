'use client';

import { Card, CardContent, Stack, Typography } from '@mui/material';
import { NoAccountsRounded } from '@mui/icons-material';

type Props = {
  searchedId: string;
};

export function MemberEmptyState({ searchedId }: Props) {
  return (
    <Card
      elevation={0}
      className="rounded-3xl bg-(--m3-palette-surfaceContainerHigh-main) p-0 shadow-none"
    >
      <CardContent className="p-10 text-center">
        <Stack spacing={1} className="items-center">
          <NoAccountsRounded
            sx={{ fontSize: 48 }}
            className="mb-2 text-(--m3-palette-onSurfaceVariant-main)"
          />
          <Typography variant="h6" className="font-bold">
            Data Anggota Tidak Ditemukan
          </Typography>
          <Typography
            variant="body2"
            className="max-w-md text-(--m3-palette-onSurfaceVariant-main)"
          >
            NIM{' '}
            <Typography
              component="strong"
              variant="inherit"
              className="font-bold text-(--m3-palette-onSurface-main)"
            >
              {searchedId}
            </Typography>{' '}
            tidak ditemukan dalam basis data anggota INFINITE. Pastikan NIM yang dimasukkan sudah
            benar.
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}
