import { IsNotEmpty, IsOptional, IsString, IsUrl } from 'class-validator';

export class IngestDocumentDto {
  @IsString()
  @IsNotEmpty({ message: 'Document title is required' })
  title!: string;

  @IsString()
  @IsOptional()
  rawContent?: string;

  @IsUrl({}, { message: 'Must provide a valid target URL for crawling' })
  @IsOptional()
  sourceUrl?: string;
}
