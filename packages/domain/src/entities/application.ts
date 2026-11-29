export class Application {
  public id: string;
  public name: string;
  public description: string;
  public launchUrl: string | null;
  public icon:
    | string
    | {
        light: string | null;
        dark: string | null;
      }
    | null;

  public constructor(
    id: string,
    name: string,
    description: string,
    launchUrl: string | null,
    icon:
      | string
      | {
          light: string | null;
          dark: string | null;
        }
      | null,
  ) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.launchUrl = launchUrl;
    this.icon = icon;
  }
}
