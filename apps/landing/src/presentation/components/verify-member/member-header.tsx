'use client';

import { Box, Chip, Stack, Typography } from '@mui/material';

export function MemberHeader() {
  return (
    <Box component="section">
      <Stack className="mx-auto max-w-2xl items-center text-center">
        <Chip label="Organisasi" color="primary" className="mb-4 font-semibold" />
        <Typography
          variant="h2"
          component="h1"
          className="text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
        >
          Cek Anggota INFINITE
        </Typography>
        <Typography
          variant="body1"
          className="mt-4 max-w-xl text-base leading-relaxed text-(--m3-palette-onSurfaceVariant-main)"
        >
          Masukkan Nomor Induk Mahasiswa (NIM) untuk memverifikasi status keanggotaan resmi
          organisasi INFINITE.
        </Typography>
      </Stack>
    </Box>
  );
}
