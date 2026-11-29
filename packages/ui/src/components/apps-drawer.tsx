'use client';

import { AppsRounded } from '@mui/icons-material';
import {
  Avatar,
  Box,
  ButtonBase,
  Grid,
  IconButton,
  Popover,
  Skeleton,
  Tooltip,
  Typography,
} from '@mui/material';
import { MouseEvent, useId, useState } from 'react';

export interface AppsDrawerItem {
  id: string;
  name: string;
  description?: string;
  launchUrl: string | null;
  icon:
    | string
    | {
        light: string | null;
        dark: string | null;
      }
    | null;
}

export interface AppsDrawerProps {
  apps: AppsDrawerItem[];
  isLoading?: boolean;
  tooltipTitle?: string;
  ariaLabel?: string;
  emptyText?: string;
}

function AppTileIcon({ icon, name }: { icon: AppsDrawerItem['icon']; name: string }) {
  const [lightError, setLightError] = useState(false);
  const [darkError, setDarkError] = useState(false);
  const [singleError, setSingleError] = useState(false);

  const initial = name.trim().charAt(0).toUpperCase() || '?';

  if (typeof icon === 'object' && icon !== null) {
    const hasLight = Boolean(icon.light) && !lightError;
    const hasDark = Boolean(icon.dark) && !darkError;

    if (hasLight && hasDark) {
      return (
        <Box
          component="span"
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center"
        >
          <Box
            component="img"
            src={icon.light!}
            alt=""
            width={36}
            height={36}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setLightError(true)}
            className="block h-9 w-9 object-contain select-none dark:hidden"
          />
          <Box
            component="img"
            src={icon.dark!}
            alt=""
            width={36}
            height={36}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setDarkError(true)}
            className="hidden h-9 w-9 object-contain select-none dark:block"
          />
        </Box>
      );
    }

    const fallbackUrl = hasLight ? icon.light : hasDark ? icon.dark : null;
    if (fallbackUrl && !singleError) {
      return (
        <Box
          component="span"
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center"
        >
          <Box
            component="img"
            src={fallbackUrl}
            alt=""
            width={36}
            height={36}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setSingleError(true)}
            className="h-9 w-9 object-contain select-none"
          />
        </Box>
      );
    }
  } else if (typeof icon === 'string' && icon.length > 0 && !singleError) {
    return (
      <Box
        component="span"
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center"
      >
        <Box
          component="img"
          src={icon}
          alt=""
          width={36}
          height={36}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => setSingleError(true)}
          className="h-9 w-9 object-contain select-none"
        />
      </Box>
    );
  }

  return (
    <Avatar
      variant="rounded"
      aria-hidden="true"
      sx={{
        bgcolor: 'primaryContainer.main',
        color: 'onPrimaryContainer.main',
      }}
      className="h-10 w-10 shrink-0 rounded-xl text-base font-semibold select-none"
    >
      {initial}
    </Avatar>
  );
}

export function AppsDrawer({
  apps,
  isLoading = false,
  tooltipTitle = 'INFINITE Apps',
  ariaLabel = 'INFINITE Apps',
  emptyText = 'No applications available.',
}: AppsDrawerProps) {
  const id = useId();
  const buttonId = `apps-drawer-button-${id}`;
  const popoverId = `apps-drawer-popover-${id}`;
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  const handleOpen = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Tooltip title={tooltipTitle}>
        <IconButton
          id={buttonId}
          onClick={handleOpen}
          size="small"
          aria-label={ariaLabel}
          aria-controls={open ? popoverId : undefined}
          aria-haspopup="dialog"
          aria-expanded={open ? 'true' : undefined}
          className={
            open
              ? 'bg-(--m3-palette-secondaryContainer-main) text-(--m3-palette-onSecondaryContainer-main)'
              : 'text-(--m3-palette-onSurfaceVariant-main)'
          }
        >
          <AppsRounded fontSize="small" />
        </IconButton>
      </Tooltip>
      <Popover
        id={popoverId}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        disableScrollLock
        marginThreshold={12}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        slotProps={{
          paper: {
            elevation: 0,
            className: 'mt-3 w-[min(336px,calc(100vw-24px))] rounded-[28px] p-2 drop-shadow-md',
            sx: [
              (theme) => ({
                bgcolor: theme.vars?.palette.surfaceContainerHigh.main,
              }),
              (theme) =>
                theme.applyStyles('dark', {
                  bgcolor: theme.vars?.palette.surfaceContainerHigh.main,
                }),
            ],
          },
        }}
      >
        <Box
          sx={{ bgcolor: 'surfaceContainer.main' }}
          className="max-h-96 overflow-y-auto rounded-[22px] p-2.5"
        >
          {isLoading ? (
            <Grid container spacing={0.75} aria-busy="true">
              {Array.from({ length: 6 }).map((_, index) => (
                <Grid key={index} size={4}>
                  <Box className="flex min-h-22 flex-col items-center justify-start gap-2 rounded-2xl px-2 py-3">
                    <Skeleton variant="rounded" width={40} height={40} className="rounded-xl" />
                    <Skeleton variant="text" width={56} height={16} />
                  </Box>
                </Grid>
              ))}
            </Grid>
          ) : apps.length === 0 ? (
            <Box className="flex flex-col items-center justify-center gap-2 px-4 py-8 text-center">
              <AppsRounded className="text-(--m3-palette-onSurfaceVariant-main) opacity-60" />
              <Typography variant="body2" className="text-(--m3-palette-onSurfaceVariant-main)">
                {emptyText}
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={0.75}>
              {apps.map((app) => {
                const isLaunchable = Boolean(app.launchUrl && app.launchUrl !== 'blank://blank');
                const content = (
                  <>
                    <AppTileIcon icon={app.icon} name={app.name} />
                    <Typography
                      variant="caption"
                      className="line-clamp-2 w-full text-center leading-tight font-medium wrap-break-word text-(--m3-palette-onSurface-main)"
                    >
                      {app.name}
                    </Typography>
                  </>
                );

                return (
                  <Grid key={app.id} size={4}>
                    {!isLaunchable ? (
                      <Box
                        title={app.name}
                        aria-disabled="true"
                        className="flex min-h-22 w-full flex-col items-center justify-start gap-2 rounded-2xl px-2 py-3 text-center opacity-60"
                      >
                        {content}
                      </Box>
                    ) : (
                      <ButtonBase
                        component="a"
                        href={app.launchUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleClose}
                        title={app.name}
                        className="flex min-h-22 w-full flex-col items-center justify-start gap-2 rounded-2xl px-2 py-3 text-center transition-colors duration-150 hover:bg-(--m3-palette-surfaceContainerHighest-main) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--m3-palette-primary-main)"
                      >
                        {content}
                      </ButtonBase>
                    )}
                  </Grid>
                );
              })}
            </Grid>
          )}
        </Box>
      </Popover>
    </>
  );
}
