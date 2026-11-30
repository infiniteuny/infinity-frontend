'use client';

import {
  Avatar,
  Button,
  CircularProgress,
  IconButton,
  List,
  Popover,
  Tooltip,
  Typography,
  useColorScheme,
} from '@mui/material';
import { NestedMenu, PathMenu, UrlMenu } from '@infiniteuny/infinity-domain';
import { NavbarDropdownMenu } from './navbar-dropdown-menu';
import { NavbarMenu } from './navbar-menu';
import {
  CloseRounded,
  DarkModeOutlined,
  LightModeOutlined,
  LogoutRounded,
  PersonRounded,
  ContrastOutlined,
} from '@mui/icons-material';
import { AppsDrawer } from '@infiniteuny/infinity-ui';
import { ClickableViewTile } from './clickable-view-tile';
import { useMemo, useState } from 'react';
import { clientContainer } from '@app/client-injection';
import { Logout } from '@infiniteuny/infinity-application';
import { match } from 'effect/Either';
import { SYMBOLS } from '@config';
import { toast } from 'react-toastify';
import { useInternalStore } from '@app/presentation/hooks';
import { useRouter } from 'next/navigation';

type ThemeMode = 'light' | 'dark' | 'system';

const NEXT_THEME_MODE: Record<ThemeMode, ThemeMode> = {
  light: 'dark',
  dark: 'system',
  system: 'light',
};

const THEME_LABELS: Record<ThemeMode, string> = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
};

const THEME_TOOLTIPS: Record<ThemeMode, string> = {
  light: 'Switch to dark mode',
  dark: 'Switch to system mode',
  system: 'Switch to light mode',
};

const DASHBOARD_NAME_REGEX = /^\s*(?:infinite\s+)?dashboard\s*$/i;
const DASHBOARD_URL_REGEX = /^https?:\/\/dash\.infiniteuny\.id(?:[/:?#]|$)/i;

type Props = {
  menus?: Required<
    PathMenu | UrlMenu | NestedMenu<Omit<PathMenu, 'icon'> | Omit<UrlMenu, 'icon'>>
  >[];
};

export function InternalNavbar({ menus }: Props) {
  const logout = useMemo(() => clientContainer.get<Logout>(SYMBOLS.Logout), []);
  const router = useRouter();
  const { mode, setMode } = useColorScheme();

  const session = useInternalStore((s) => s.session);
  const applications = useInternalStore((s) => s.applications);
  const drawerApplications = useMemo(
    () =>
      applications.filter(
        (app) =>
          !DASHBOARD_NAME_REGEX.test(app.name) && !DASHBOARD_URL_REGEX.test(app.launchUrl ?? ''),
      ),
    [applications],
  );
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const open = Boolean(anchorEl);

  const currentMode: ThemeMode = mode ?? 'system';

  const handleToggleTheme = () => {
    setMode(NEXT_THEME_MODE[currentMode]);
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setAnchorEl(null);
    try {
      const result = await logout.execute();
      match(result, {
        onLeft: (error) => {
          toast.error(error.message || 'Failed to log out. Please try again.');
          setIsLoggingOut(false);
        },
        onRight: (redirectUrl) => {
          if (!redirectUrl) {
            router.push('/login');
          }
        },
      });
    } catch (error) {
      toast.error(
        error instanceof Error && error.message
          ? error.message
          : 'Failed to log out. Please try again.',
      );
      setIsLoggingOut(false);
    }
  };

  return (
    <nav className="flex grow items-center justify-end gap-2 md:ml-4">
      <List dense={true} disablePadding={true} className="hidden items-center text-center md:flex">
        {menus &&
          menus.map((menu) => {
            if ('path' in menu || 'url' in menu) {
              return <NavbarMenu key={menu.name} menu={menu as PathMenu | UrlMenu} />;
            } else {
              return <NavbarDropdownMenu key={menu.name} menu={menu as NestedMenu} />;
            }
          })}
      </List>
      <Tooltip title={THEME_TOOLTIPS[currentMode]}>
        <IconButton
          onClick={handleToggleTheme}
          aria-label="Toggle color scheme"
          size="small"
          className="hidden text-(--m3-palette-onSurfaceVariant-main) md:inline-flex"
        >
          {currentMode === 'light' ? (
            <LightModeOutlined fontSize="small" />
          ) : currentMode === 'dark' ? (
            <DarkModeOutlined fontSize="small" />
          ) : (
            <ContrastOutlined fontSize="small" />
          )}
        </IconButton>
      </Tooltip>
      <AppsDrawer apps={drawerApplications} />
      <IconButton
        onClick={handleClick}
        size="small"
        className="p-1"
        aria-label="INFINITE Account"
        aria-controls={open ? 'account-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
      >
        <Avatar
          variant="circular"
          sizes="32px"
          // src={session?.user?.image || '/assets/img/profile.png'}
          alt="User"
          className="h-8 w-8"
        />
      </IconButton>
      <Popover
        id="account-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        disableScrollLock
        keepMounted
        marginThreshold={0}
        slotProps={{
          paper: {
            elevation: 0,
            className:
              'max-w-[100%] min-w-[200px] w-[350px] p-4 mt-3 rounded-2xl drop-shadow-md max-[450px]:flex! max-[450px]:flex-col! max-[450px]:w-full! max-[450px]:right-0! max-[450px]:left-0! max-[450px]:top-0! max-[450px]:bottom-0! max-[450px]:m-0! max-[450px]:h-screen! max-[450px]:max-h-screen! max-[450px]:rounded-none! max-[450px]:py-12! max-[450px]:px-6!',
            sx: [
              (theme) => ({
                bgcolor: theme.vars?.palette.surfaceContainerHigh.main,
                '&::before': {
                  bgcolor: theme.vars?.palette.surfaceContainerHigh.main,
                },
              }),
              (theme) =>
                theme.applyStyles('dark', {
                  bgcolor: theme.vars?.palette.surfaceContainerHigh.main,
                  '&::before': {
                    bgcolor: theme.vars?.palette.surfaceContainerHigh.main,
                  },
                }),
            ],
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <Typography variant="h5" className="px-4 text-center">
          Hi! {session?.user.name || 'User'}
        </Typography>
        <ClickableViewTile
          title="Profile"
          position="top"
          icon={<PersonRounded />}
          href="/settings/profile"
          className="mt-6 md:rounded-2xl!"
          sx={{ bgcolor: 'surfaceContainer.main' }}
        />
        <ClickableViewTile
          title="Theme"
          position="bottom"
          icon={
            currentMode === 'light' ? (
              <LightModeOutlined />
            ) : currentMode === 'dark' ? (
              <DarkModeOutlined />
            ) : (
              <ContrastOutlined />
            )
          }
          trailingIcon={
            <Typography variant="body2" color="textSecondary">
              {THEME_LABELS[currentMode]}
            </Typography>
          }
          onClick={(e) => {
            e.stopPropagation();
            handleToggleTheme();
          }}
          className="mt-1 md:hidden!"
          sx={{ bgcolor: 'surfaceContainer.main' }}
        />
        <Button
          variant="tonal"
          fullWidth
          disabled={isLoggingOut}
          className="mt-4 max-[450px]:mt-auto!"
          size="large"
          startIcon={
            isLoggingOut ? (
              <CircularProgress size={16} color="inherit" />
            ) : (
              <LogoutRounded fontSize="small" />
            )
          }
          onClick={handleLogout}
        >
          {isLoggingOut ? 'Logging out...' : 'Logout'}
        </Button>
        <IconButton
          onClick={handleClose}
          className="absolute top-2 right-2 hidden max-[450px]:block!"
          aria-label="Close"
        >
          <CloseRounded />
        </IconButton>
      </Popover>
    </nav>
  );
}
