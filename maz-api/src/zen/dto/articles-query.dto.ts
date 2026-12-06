import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

export const articleTopics = [
  'Mental wellness',
  'Mindfulness',
  'Self-awareness',
  'Relationships',
  'Emotional wellbeing',
  'Financial literacy',
  'Life skills',
  'Personal development',
  'Everyday wellbeing',
] as const;

export const articleKinds = ['Article', 'Guide', 'Resource'] as const;

export class ArticlesQueryDto {
  @IsOptional()
  @IsIn(articleTopics)
  topic?: (typeof articleTopics)[number];

  @IsOptional()
  @IsIn(articleKinds)
  kind?: (typeof articleKinds)[number];

  @IsOptional()
  @IsString()
  @MaxLength(100)
  q?: string;
}
