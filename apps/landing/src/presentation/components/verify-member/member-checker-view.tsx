'use client';

import { Alert, Box, Card, CardContent, Container, Skeleton, Stack } from '@mui/material';
import { clientContainer } from '@app/client-injection';
import { FormEvent, useState } from 'react';
import { GetUsers } from '@infiniteuny/infinity-application';
import { isRight } from 'effect/Either';
import { MemberEmptyState } from './member-empty-state';
import { MemberHeader } from './member-header';
import { MemberInitialState } from './member-initial-state';
import { MemberResultCard } from './member-result-card';
import { MemberSearchSection } from './member-search-section';
import { SYMBOLS } from '@config';
import { UserDto, UserMapper } from '@infiniteuny/infinity-infrastructure';

const STUDENT_ID_LENGTH = 11;
const STUDENT_ID_REGEX = /^\d{11}$/;

type Props = {
  initialStudentId?: string;
  initialMatchedUsers?: UserDto[];
};

export function MemberCheckerView({ initialStudentId = '', initialMatchedUsers }: Props) {
  const sanitizedInitialId = initialStudentId.replace(/\D+/g, '').slice(0, STUDENT_ID_LENGTH);
  const [studentId, setStudentId] = useState(sanitizedInitialId);
  const [searchedId, setSearchedId] = useState(
    STUDENT_ID_REGEX.test(initialStudentId) ? initialStudentId : '',
  );
  const [matchedUsers, setMatchedUsers] = useState<UserDto[] | undefined>(initialMatchedUsers);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const syncUrlParam = (nim: string) => {
    const url = new URL(window.location.href);
    url.searchParams.delete('student_id');
    if (nim) {
      url.searchParams.set('nim', nim);
    } else {
      url.searchParams.delete('nim');
    }
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  };

  const handleStudentIdChange = (value: string) => {
    setStudentId(value.replace(/\D+/g, '').slice(0, STUDENT_ID_LENGTH));
  };

  const handleClear = () => {
    setStudentId('');
    setSearchedId('');
    setMatchedUsers(undefined);
    setErrorMessage(null);
    syncUrlParam('');
  };

  const handleSearch = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = studentId.trim();
    if (!STUDENT_ID_REGEX.test(trimmed)) return;

    setLoading(true);
    setErrorMessage(null);
    setSearchedId(trimmed);
    syncUrlParam(trimmed);

    try {
      const getUsers = clientContainer.get<GetUsers>(SYMBOLS.GetUsers);
      const result = await getUsers.execute(
        ['major', 'major.degree', 'major.faculty'],
        { studentId: trimmed },
        undefined,
        { perPage: 10 },
        undefined,
        false,
      );

      if (isRight(result)) {
        const [users] = result.right;
        setMatchedUsers(users.map((u) => UserMapper.fromDomainToDto(u) as UserDto));
      } else {
        setErrorMessage('Gagal memeriksa data keanggotaan. Silakan coba beberapa saat lagi.');
      }
    } catch {
      setErrorMessage('Terjadi kesalahan jaringan saat memeriksa data keanggotaan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="flex min-h-[calc(100vh-9.625rem)] flex-col">
      <Box className="pt-12 pb-8 md:pt-16 md:pb-12">
        <Container maxWidth="lg">
          <MemberHeader />
        </Container>
      </Box>

      <Box className="relative">
        <Box
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -bottom-px bg-(--m3-palette-surfaceContainerLowest-main)"
        />
        <Container maxWidth="lg" className="relative z-10">
          <MemberSearchSection
            studentId={studentId}
            onStudentIdChange={handleStudentIdChange}
            onSubmit={handleSearch}
            onClear={handleClear}
            loading={loading}
          />
        </Container>
      </Box>

      <Box
        aria-live="polite"
        className="flex-1 bg-(--m3-palette-surfaceContainerLowest-main) pt-10 pb-16 md:pt-12 md:pb-20"
      >
        <Container maxWidth="md">
          {errorMessage && (
            <Alert severity="error" className="mb-6 rounded-2xl">
              {errorMessage}
            </Alert>
          )}

          {loading ? (
            <Card
              elevation={0}
              aria-busy="true"
              className="overflow-hidden rounded-4xl bg-(--m3-palette-surfaceContainer-main) p-0 shadow-none"
            >
              <Skeleton variant="rectangular" height={56} />
              <CardContent className="p-6 sm:p-8">
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} className="items-center">
                  <Skeleton variant="circular" width={80} height={80} />
                  <Box className="w-full flex-1">
                    <Skeleton variant="text" width="55%" height={40} />
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          ) : matchedUsers !== undefined ? (
            matchedUsers.length > 0 ? (
              <Stack spacing={4}>
                {matchedUsers.map((user) => (
                  <MemberResultCard key={user.id} user={user} />
                ))}
              </Stack>
            ) : (
              <MemberEmptyState searchedId={searchedId} />
            )
          ) : !errorMessage ? (
            <MemberInitialState />
          ) : null}
        </Container>
      </Box>
    </Box>
  );
}
