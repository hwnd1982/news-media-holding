import styled from '@emotion/styled';

export const Card = styled.article`
  position: relative;
  border-radius: 1rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  overflow: hidden;
  box-sizing: border-box;
  transition: transform .2s ease-in-out;
  z-index: 1;

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #222326;
    background-image: url('https://cdn.prod.website-files.com/6674f0cdb5b7b401612cf015/6674f0cdb5b7b401612cf065_noise-50.avif');
    background-position: 0 0;
    background-size: 200px;
    opacity: 0.8;
    z-index: -1;
  }

  &:hover {
    transform: scale(.975);
  }
`;

export const Title = styled.h2`
  font-size: 1.25rem;
  margin: 0;
`;

export const Body = styled.p`
  flex-grow: 1;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
  margin: 0;
`;

export const Tags = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

export const Tag = styled.span`
  border-radius: 4px;
  padding: 2px 6px;
  font-size: 0.75rem;
  background-image: url(https://cdn.prod.website-files.com/6674f0c…/6674f0c…_noise-50.avif), linear-gradient(45deg, #b0567d, #b93d3e);
  background-position: 0 0, 0 0;
  background-size: 200px, auto;
`;

export const Reactions = styled.div`
  font-size: 0.875rem;
  color: #a2a2a4;
  display: flex;
  justify-content: space-between;
`;

export const LikeGroup = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  margin-top: auto; // чтобы лайки/дизлайки были внизу
`;

export const StatItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--text-color);
  font-size: 0.875rem;
`;