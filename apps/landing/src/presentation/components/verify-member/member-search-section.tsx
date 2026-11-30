'use client';

import { ArrowForwardRounded, CloseRounded, SearchRounded } from '@mui/icons-material';
import {
  Box,
  CircularProgress,
  Divider,
  IconButton,
  InputAdornment,
  InputBase,
  Paper,
  Stack,
  Tooltip,
} from '@mui/material';
import { FormEvent, useRef } from 'react';

const STUDENT_ID_LENGTH = 11;
const STUDENT_ID_REGEX = /^\d{11}$/;

type Props = {
  studentId: string;
  onStudentIdChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onClear: () => void;
  loading: boolean;
};

export function MemberSearchSection({
  studentId,
  onStudentIdChange,
  onSubmit,
  onClear,
  loading,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const hasValue = studentId.length > 0;
  const canSubmit = STUDENT_ID_REGEX.test(studentId) && !loading;

  const handleClear = () => {
    onClear();
    inputRef.current?.focus();
  };

  return (
    <Paper
      component="form"
      role="search"
      aria-label="Cek keanggotaan berdasarkan NIM"
      elevation={0}
      noValidate
      onSubmit={onSubmit}
      sx={[
        (theme) => ({
          background: theme.vars?.palette.surfaceContainerHigh.main,
          '&:hover, &:focus-within': {
            background: theme.vars?.palette.surfaceContainerHighest.main,
          },
        }),
        (theme) =>
          theme.applyStyles('dark', {
            background: theme.vars?.palette.surfaceContainerHigh.main,
            '&:hover, &:focus-within': {
              background: theme.vars?.palette.surfaceContainerHighest.main,
            },
          }),
      ]}
      className={`mx-auto flex h-14 w-full max-w-180 items-center rounded-full pl-4 shadow-none transition-colors duration-200 focus-within:ring-2 focus-within:ring-(--m3-palette-primary-main) motion-reduce:transition-none ${
        hasValue || loading ? 'pr-2' : 'pr-4'
      }`}
    >
      <InputBase
        inputRef={inputRef}
        type="search"
        value={studentId}
        onChange={(e) =>
          onStudentIdChange(e.target.value.replace(/\D+/g, '').slice(0, STUDENT_ID_LENGTH))
        }
        placeholder="Ketik NIM (contoh: 14051130001)"
        fullWidth
        startAdornment={
          <InputAdornment position="start" className="mr-4 text-(--m3-palette-onSurface-main)">
            <SearchRounded sx={{ fontSize: 24 }} aria-hidden="true" />
          </InputAdornment>
        }
        endAdornment={
          loading ? (
            <InputAdornment position="end" className="ml-2">
              <Box
                aria-label="Memeriksa NIM"
                className="flex h-10 w-10 items-center justify-center text-(--m3-palette-primary-main)"
              >
                <CircularProgress size={20} color="inherit" />
              </Box>
            </InputAdornment>
          ) : hasValue ? (
            <InputAdornment position="end" className="ml-2">
              <Stack direction="row" className="items-center">
                <Tooltip title="Hapus">
                  <IconButton
                    type="button"
                    size="small"
                    aria-label="Hapus NIM"
                    onClick={handleClear}
                    className="h-10 w-10 text-(--m3-palette-onSurfaceVariant-main)"
                  >
                    <CloseRounded sx={{ fontSize: 20 }} />
                  </IconButton>
                </Tooltip>

                <Divider
                  orientation="vertical"
                  flexItem
                  aria-hidden="true"
                  className="mx-0.5 my-2 border-(--m3-palette-outlineVariant)"
                />

                <Tooltip title="Periksa NIM">
                  <Box component="span" className="inline-flex">
                    <IconButton
                      type="submit"
                      size="small"
                      disabled={!canSubmit}
                      aria-label="Periksa NIM"
                      className="h-10 w-10 text-(--m3-palette-primary-main)"
                    >
                      <ArrowForwardRounded sx={{ fontSize: 20 }} />
                    </IconButton>
                  </Box>
                </Tooltip>
              </Stack>
            </InputAdornment>
          ) : null
        }
        inputProps={{
          'aria-label': 'Nomor Induk Mahasiswa (NIM)',
          autoComplete: 'off',
          enterKeyHint: 'search',
          inputMode: 'numeric',
          maxLength: STUDENT_ID_LENGTH,
        }}
        slotProps={{
          input: {
            className:
              'p-0 text-base leading-6 text-(--m3-palette-onSurface-main) placeholder:text-(--m3-palette-onSurfaceVariant-main) placeholder:opacity-100 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden',
          },
        }}
      />
    </Paper>
  );
}
