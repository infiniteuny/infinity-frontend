'use client';

import Link from 'next/link';
import {
  AccountBalanceRounded,
  ArrowForwardRounded,
  CalendarMonthRounded,
  SchoolRounded,
  StarsRounded,
  VerifiedRounded,
} from '@mui/icons-material';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import { UserDto } from '@infiniteuny/infinity-infrastructure';
import { ViewTile } from '@app/presentation/components/shared';

type Props = {
  user: UserDto;
};

function formatDate(iso?: string | null) {
  if (!iso) return 'Sekarang';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function MemberResultCard({ user }: Props) {
  const facultyDisplay = user.major?.faculty?.name || '-';
  const majorDisplay =
    [user.major?.degree?.name, user.major?.name].filter(Boolean).join(' ') || '-';

  return (
    <Card
      elevation={0}
      className="overflow-hidden rounded-4xl bg-(--m3-palette-surfaceContainer-main) p-0 shadow-none"
    >
      <Box className="bg-(--m3-palette-primaryContainer-main) px-6 py-4 text-(--m3-palette-onPrimaryContainer-main)">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          className="items-center justify-between gap-2"
        >
          <Stack direction="row" spacing={1.5} className="items-center">
            <VerifiedRounded />
            <Typography variant="subtitle1" className="font-bold">
              Anggota Terdaftar INFINITE
            </Typography>
          </Stack>
          {user.is_extraordinary && (
            <Chip
              icon={<StarsRounded fontSize="small" />}
              label="Anggota Luar Biasa"
              color="secondary"
              size="small"
              className="font-semibold"
            />
          )}
        </Stack>
      </Box>

      <CardContent className="p-6 sm:p-8">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={3}
          className="items-center justify-between"
        >
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={{ xs: 2, sm: 3 }}
            className="items-center text-center sm:text-left"
          >
            <Stack className="shrink-0 items-center">
              <Avatar variant="circular" alt={user.name} className="h-20 w-20" />
              <Chip
                label={user.is_active ? 'Aktif' : 'Tidak Aktif'}
                color={user.is_active ? 'success' : 'error'}
                size="small"
                className="z-10 -mt-2.5 font-semibold ring-2 ring-(--m3-palette-surfaceContainer-main)"
              />
            </Stack>
            <Box className="flex-1">
              <Typography variant="h4" className="font-extrabold">
                {user.name}
              </Typography>
            </Box>
          </Stack>

          <Button
            component={Link}
            href={`/members/${encodeURIComponent(user.username)}`}
            variant="tonal"
            color="primary"
            endIcon={<ArrowForwardRounded />}
            className="shrink-0"
          >
            Lihat Profil
          </Button>
        </Stack>

        <Divider className="my-6" />

        <Grid container spacing={0.5}>
          <Grid size={12}>
            <ViewTile
              icon={<AccountBalanceRounded />}
              title="Fakultas"
              subtitle={facultyDisplay}
              position="top"
            />
          </Grid>
          <Grid size={12}>
            <ViewTile
              icon={<SchoolRounded />}
              title="Program Studi"
              subtitle={majorDisplay}
              position="middle"
            />
          </Grid>
          <Grid size={12}>
            <ViewTile
              icon={<CalendarMonthRounded />}
              title="Periode Keanggotaan"
              subtitle={`${formatDate(user.start_date)} — ${formatDate(user.end_date)}`}
              position="bottom"
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
