import { ThumbsUp, ThumbsDown, Eye } from 'lucide-react';
import type { NewsCardProps } from './types';
import * as S from './styles';

export const NewsCard = (props: NewsCardProps) => {
  const { title, body, tags, reactions, views } = props;

  return (
    <S.Card role="article" aria-label={title} tabIndex={0}>
      <S.Title>{title}</S.Title>
      <S.Body>{body}</S.Body>
      <S.Tags>
        {tags.map((tag) => (
          <S.Tag key={tag}>{tag}</S.Tag>
        ))}
      </S.Tags>
      <S.Reactions>
        <S.LikeGroup>  
          <S.StatItem><ThumbsUp size={16}/> {reactions.likes}</S.StatItem>
          <S.StatItem><ThumbsDown size={16} /> {reactions.dislikes}</S.StatItem>
        </S.LikeGroup>
        <S.StatItem><Eye size={16} /> {views}</S.StatItem>
      </S.Reactions>
    </S.Card>
  );
};
