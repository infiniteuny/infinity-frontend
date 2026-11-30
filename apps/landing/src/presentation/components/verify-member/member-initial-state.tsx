'use client';

import Image from 'next/image';
import { Stack, Typography } from '@mui/material';

export function MemberInitialState() {
  return (
    <Stack className="mx-auto max-w-md items-center py-4 text-center">
      <Image
        src="/assets/images/person-search.svg"
        alt="Ilustrasi verifikasi anggota INFINITE UNY"
        width={260}
        height={287}
        priority
        className="h-auto w-full max-w-48 object-contain select-none sm:max-w-56 md:max-w-64"
      />
      <Typography variant="h6" className="mt-6 font-bold text-(--m3-palette-onSurface-main)">
        Verifikasi Data Anggota
      </Typography>
      <Typography
        variant="body2"
        className="mt-1.5 leading-relaxed text-(--m3-palette-onSurfaceVariant-main)"
      >
        Ketik NIM pada kolom pencarian di atas lalu tekan Enter untuk memverifikasi dan menampilkan
        detail keanggotaan.
      </Typography>
    </Stack>
  );
}
