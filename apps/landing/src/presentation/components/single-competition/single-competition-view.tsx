'use client';

import {
  AccountBalanceRounded,
  CalendarTodayRounded,
  CategoryRounded,
  EventAvailableRounded,
  PlaceRounded,
} from '@mui/icons-material';
import { Box, Container, Grid, Snackbar, Typography } from '@mui/material';
import {
  CompetitionInstanceDto,
  CompetitionInstanceMapper,
} from '@infiniteuny/infinity-infrastructure';
import { RichTextViewer, ViewTile } from '@app/presentation/components/shared';
import { CompetitionTemporalState, SingleCompetitionHeader } from './single-competition-header';
import { ReactNode, useState } from 'react';

type Props = {
  initialCompetitionInstance: CompetitionInstanceDto;
};

type DetailItem = {
  label: string;
  value: string;
  icon: ReactNode;
};

function formatFullDate(date: Date): string {
  if (Number.isNaN(date.getTime())) return '-';
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

function getTemporalStatus(
  startDate: Date,
  endDate: Date,
): {
  state: CompetitionTemporalState;
  label: 'Selesai' | 'Akan Datang' | 'Berlangsung';
} {
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const startUtc = Date.UTC(
    startDate.getUTCFullYear(),
    startDate.getUTCMonth(),
    startDate.getUTCDate(),
  );
  const endUtc = Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate());

  if (endUtc < todayUtc) {
    return { state: 'PAST', label: 'Selesai' };
  }
  if (startUtc <= todayUtc && endUtc >= todayUtc) {
    return { state: 'ONGOING', label: 'Berlangsung' };
  }
  return { state: 'UPCOMING', label: 'Akan Datang' };
}

function formatOrganizerTypeLabel(typeName?: string): string | undefined {
  const trimmed = typeName?.trim();
  if (!trimmed) return undefined;
  return /^kompetisi\b/i.test(trimmed) ? trimmed : `Kompetisi ${trimmed}`;
}

export function SingleCompetitionView({ initialCompetitionInstance }: Props) {
  const [copied, setCopied] = useState(false);
  const instance = CompetitionInstanceMapper.fromDtoToDomain(initialCompetitionInstance);

  const logoUrl =
    typeof instance.logo === 'string' && instance.logo.trim() !== '' ? instance.logo : undefined;
  const status = getTemporalStatus(instance.startDate, instance.endDate);
  const organizerTypeLabel = formatOrganizerTypeLabel(instance.organizerType?.name);
  const organizerSummary = [instance.organizer?.trim(), organizerTypeLabel]
    .filter(Boolean)
    .join(' • ');

  const detailItems: DetailItem[] = [
    {
      label: 'Tanggal Mulai',
      value: formatFullDate(instance.startDate),
      icon: <CalendarTodayRounded className="text-(--m3-palette-primary-main)" />,
    },
    {
      label: 'Tanggal Selesai',
      value: formatFullDate(instance.endDate),
      icon: <EventAvailableRounded className="text-(--m3-palette-primary-main)" />,
    },
    {
      label: 'Lokasi',
      value: instance.location || '-',
      icon: <PlaceRounded className="text-(--m3-palette-primary-main)" />,
    },
    {
      label: 'Penyelenggara',
      value: instance.organizer || '-',
      icon: <AccountBalanceRounded className="text-(--m3-palette-primary-main)" />,
    },
    {
      label: 'Jenis',
      value: organizerTypeLabel ?? '-',
      icon: <CategoryRounded className="text-(--m3-palette-primary-main)" />,
    },
  ];

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData: ShareData = {
      title: instance.name,
      text: organizerSummary ? `${instance.name} (${organizerSummary})` : instance.name,
      url: shareUrl,
    };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      <Box className="flex min-h-[calc(100vh-9.625rem)] flex-col">
        <Box className="pt-12 pb-10 md:pt-16 md:pb-14">
          <Container maxWidth="lg">
            <SingleCompetitionHeader
              name={instance.name}
              subtitle={organizerSummary}
              logoUrl={logoUrl}
              officialUrl={instance.url}
              statusState={status.state}
              statusLabel={status.label}
              onShare={handleShare}
            />
          </Container>
        </Box>

        <Box className="flex-1 bg-(--m3-palette-surfaceContainerLowest-main) py-10 md:py-14">
          <Container maxWidth="lg">
            <Grid container spacing={{ xs: 6, lg: 8 }} className="items-start">
              <Grid size={{ xs: 12, lg: 4 }} className="lg:sticky lg:top-24 lg:order-2">
                <Box component="aside">
                  <Typography
                    variant="h6"
                    component="h2"
                    className="mb-5 font-bold tracking-tight text-(--m3-palette-onSurface-main)"
                  >
                    Rincian Pelaksanaan
                  </Typography>

                  <Grid container spacing={0.5}>
                    {detailItems.map((item, index) => {
                      const position =
                        detailItems.length === 1
                          ? 'single'
                          : index === 0
                            ? 'top'
                            : index === detailItems.length - 1
                              ? 'bottom'
                              : 'middle';

                      return (
                        <Grid key={item.label} size={12}>
                          <ViewTile
                            icon={item.icon}
                            title={item.label}
                            subtitle={item.value}
                            position={position}
                          />
                        </Grid>
                      );
                    })}
                  </Grid>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, lg: 8 }} className="lg:order-1">
                <Box component="section">
                  <Typography
                    variant="h6"
                    component="h2"
                    className="mb-5 font-bold tracking-tight text-(--m3-palette-onSurface-main)"
                  >
                    Tentang Kompetisi
                  </Typography>
                  <RichTextViewer
                    value={instance.description}
                    emptyText="Belum ada deskripsi untuk kompetisi ini."
                  />
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Box>

      <Snackbar
        open={copied}
        autoHideDuration={2500}
        onClose={() => setCopied(false)}
        message="Tautan kompetisi berhasil disalin"
      />
    </>
  );
}
