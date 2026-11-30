import { cache } from 'react';
import {
  CompetitionInstanceDto,
  CompetitionInstanceMapper,
} from '@infiniteuny/infinity-infrastructure';
import { extractTiptapPlainText } from '@app/utils';
import { GetCompetitionInstance } from '@infiniteuny/infinity-application';
import { Main } from '@app/presentation/components/shared';
import { match } from 'effect/Either';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NotFoundError } from '@infiniteuny/infinity-domain';
import { serverContainer } from '@app/server-injection';
import { SingleCompetitionView } from '@app/presentation/components/single-competition';
import { SYMBOLS } from '@config';

type Props = {
  params: Promise<{ id: string }>;
};

const getCachedCompetitionInstance = cache(async (id: string) => {
  const getCompetitionInstance = serverContainer.get<GetCompetitionInstance>(
    SYMBOLS.GetCompetitionInstance,
  );
  return await getCompetitionInstance.execute(id, ['organizer_type'], undefined, false);
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const result = await getCachedCompetitionInstance(id);

  const instance = match(result, {
    onLeft: (error) => {
      if (error instanceof NotFoundError) {
        notFound();
      } else {
        throw error;
      }
    },
    onRight: (data) => data,
  });

  const plainDescription = extractTiptapPlainText(instance.description);

  return {
    title: instance.shortname ? `${instance.shortname} — ${instance.name}` : instance.name,
    description: plainDescription || `Detail informasi kompetisi ${instance.name}.`,
  };
}

export default async function SingleCompetitionPage({ params }: Props) {
  const { id } = await params;
  const result = await getCachedCompetitionInstance(id);

  const instance = match(result, {
    onLeft: (error) => {
      if (error instanceof NotFoundError) {
        notFound();
      } else {
        throw error;
      }
    },
    onRight: (data) => data,
  });

  return (
    <Main>
      <SingleCompetitionView
        initialCompetitionInstance={
          CompetitionInstanceMapper.fromDomainToDto(instance) as CompetitionInstanceDto
        }
      />
    </Main>
  );
}
