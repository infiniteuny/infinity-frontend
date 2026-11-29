import { Application } from '@infiniteuny/infinity-domain';

export interface ApplicationDto {
  id: string;
  name: string;
  description: string;
  launch_url: string | null;
  icon:
    | string
    | {
        light: string | null;
        dark: string | null;
      }
    | null;
}

export class ApplicationMapper {
  public static fromDomainToDto(application: Partial<Application>): Partial<ApplicationDto> {
    return {
      id: application.id,
      name: application.name,
      description: application.description,
      launch_url: application.launchUrl,
      icon:
        application.icon === null || typeof application.icon === 'string'
          ? application.icon
          : application.icon
            ? {
                light: application.icon.light,
                dark: application.icon.dark,
              }
            : undefined,
    };
  }

  public static fromDtoToDomain(dto: ApplicationDto): Application {
    return new Application(
      dto.id,
      dto.name,
      dto.description,
      dto.launch_url,
      dto.icon === null || typeof dto.icon === 'string'
        ? dto.icon
        : {
            light: dto.icon.light,
            dark: dto.icon.dark,
          },
    );
  }
}
