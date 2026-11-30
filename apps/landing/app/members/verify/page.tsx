import { GetUsers } from '@infiniteuny/infinity-application';
import { isRight } from 'effect/Either';
import { Main } from '@app/presentation/components/shared';
import { MemberCheckerView } from '@app/presentation/components/verify-member';
import { Metadata } from 'next';
import { serverContainer } from '@app/server-injection';
import { SYMBOLS } from '@config';
import { UserDto, UserMapper } from '@infiniteuny/infinity-infrastructure';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Cek Keanggotaan',
  description:
    'Verifikasi status keanggotaan resmi komunitas Teknologi Informasi INFINITE Universitas Negeri Yogyakarta menggunakan NIM.',
};

const STUDENT_ID_REGEX = /^\d{11}$/;

type Props = {
  searchParams: Promise<{ student_id?: string; nim?: string }>;
};

export default async function MemberPage({ searchParams }: Props) {
  const params = await searchParams;
  const rawStudentId = (params.student_id ?? params.nim ?? '').trim();
  const isValidStudentId = STUDENT_ID_REGEX.test(rawStudentId);
  const initialStudentId = isValidStudentId
    ? rawStudentId
    : rawStudentId.replace(/\D+/g, '').slice(0, 11);

  let initialMatchedUsers: UserDto[] | undefined;
  if (isValidStudentId) {
    const getUsers = serverContainer.get<GetUsers>(SYMBOLS.GetUsers);
    const result = await getUsers.execute(
      ['major', 'major.degree', 'major.faculty'],
      { studentId: initialStudentId },
      undefined,
      { perPage: 10 },
      undefined,
      false,
    );
    if (isRight(result)) {
      initialMatchedUsers = result.right[0].map((u) => UserMapper.fromDomainToDto(u) as UserDto);
    }
  }

  return (
    <Main>
      <MemberCheckerView
        initialStudentId={initialStudentId}
        initialMatchedUsers={initialMatchedUsers}
      />
    </Main>
  );
}
