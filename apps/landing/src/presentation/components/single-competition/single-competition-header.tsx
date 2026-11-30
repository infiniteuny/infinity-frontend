'use client';

import { EmojiEventsRounded, OpenInNewRounded, ShareRounded } from '@mui/icons-material';
import { Avatar, Box, Button, Chip, Grid, Stack, Typography } from '@mui/material';

export type CompetitionTemporalState = 'ONGOING' | 'UPCOMING' | 'PAST';

type Props = {
  name: string;
  subtitle?: string;
  logoUrl?: string;
  officialUrl?: string | null;
  statusState: CompetitionTemporalState;
  statusLabel: 'Selesai' | 'Akan Datang' | 'Berlangsung';
  onShare: () => void;
};

export function SingleCompetitionHeader({
  name,
  subtitle,
  logoUrl,
  officialUrl,
  statusState,
  statusLabel,
  onShare,
}: Props) {
  const statusChipClass =
    statusState === 'ONGOING'
      ? 'bg-(--m3-palette-primaryContainer-main) text-(--m3-palette-onPrimaryContainer-main)'
      : statusState === 'UPCOMING'
        ? 'bg-(--m3-palette-secondaryContainer-main) text-(--m3-palette-onSecondaryContainer-main)'
        : 'bg-(--m3-palette-surfaceContainerHigh-main) text-(--m3-palette-onSurfaceVariant-main)';

  return (
    <Box component="section">
      <Grid container spacing={{ xs: 5, lg: 6 }} className="items-center">
        <Grid size={{ xs: 12, lg: 7 }}>
          <Stack className="items-center text-center lg:items-start lg:text-left">
            <Box className="mb-4 inline-grid grid-cols-2 gap-2">
              <Chip label="Kompetisi" color="primary" className="h-8 w-full font-semibold" />
              <Chip label={statusLabel} className={`h-8 w-full font-semibold ${statusChipClass}`} />
            </Box>

            <Typography
              variant="h2"
              component="h1"
              className="text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            >
              {name}
            </Typography>

            {subtitle ? (
              <Typography
                variant="body1"
                className="mt-4 max-w-2xl text-base leading-relaxed text-(--m3-palette-onSurfaceVariant-main)"
              >
                {subtitle}
              </Typography>
            ) : null}

            <Stack
              direction="row"
              spacing={1.5}
              className="mt-6 flex-wrap items-center justify-center gap-y-2 lg:justify-start"
            >
              {officialUrl ? (
                <Button
                  component="a"
                  href={officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="filled"
                  color="primary"
                  endIcon={<OpenInNewRounded sx={{ fontSize: 18 }} />}
                  className="px-6"
                >
                  Lihat Info Resmi
                </Button>
              ) : null}

              <Button
                variant="outlined"
                startIcon={<ShareRounded sx={{ fontSize: 18 }} />}
                onClick={onShare}
                className="px-5"
              >
                Bagikan
              </Button>
            </Stack>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }} className="flex justify-center lg:justify-end">
          <Avatar
            src={logoUrl}
            alt={name}
            variant="rounded"
            slotProps={{ img: { className: 'h-full w-full object-cover' } }}
            className="h-44 w-44 shrink-0 overflow-hidden rounded-4xl bg-(--m3-palette-surfaceContainerHigh-main) text-(--m3-palette-primary-main) ring-1 ring-(--m3-palette-outlineVariant)/40 sm:h-52 sm:w-52 lg:h-60 lg:w-60"
          >
            <EmojiEventsRounded sx={{ fontSize: { xs: 56, sm: 68, lg: 80 } }} />
          </Avatar>
        </Grid>
      </Grid>
    </Box>
  );
}
