// ui/loaders.ts
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { LoaderSvg } from './loader-svg';

const drop = keyframes`
  0%, 5% {translate: 0 -50%;}
	95%, 100% {translate: 0 50%;}
`;
const pulse = keyframes`
  0%, 20% { transform: scale(1); }
	50%, 100% { transform: scale(0); }
`;

export const LoaderItem = styled(LoaderSvg)`
  display: block;
  width: 100%;
  overflow: visible !important;
  --speed: 0.875s;

  g:nth-of-type(1) { --delay: 0.35; }
  g:nth-of-type(2) { --delay: 0.5; }
  g:nth-of-type(3) { --delay: 0.75; }
  g:nth-of-type(4) { --delay: 1; }
  g:nth-of-type(5) { --delay: 0.75; }
  g:nth-of-type(6) { --delay: 0.5; }
  g:nth-of-type(7) { --delay: 0.35; }

  line {
    transform-origin: 50% 50%;
    animation: ${drop} var(--speed) calc((var(--delay) * -1s)) infinite alternate ease-in-out;
  }

  line,
  circle {
    transform-box: fill-box;
  }

  circle:first-of-type {
    transform-origin: 50% 100%;
    animation: ${pulse} calc(var(--speed) * 2) calc((var(--delay) * -1s)) infinite ease-in-out;
  }

  circle:last-of-type {
    transform-origin: 50% 0%;
    animation: ${pulse} calc(var(--speed) * 2) calc(((var(--delay) * -1s) + (var(--speed) * -1))) infinite ease-in-out;
  }
`;

export const EndMessage = styled.div`
  padding: 24px;
  margin: 0;
  text-align: center;
  color: #fff;
  font-size: 1.25rem;
  font-weight: 500;
  border-radius: 16px;
  background-image: url(https://cdn.prod.website-files.com/6674f0c…/6674f0c…_noise-50.avif), linear-gradient(to right, #19332e, #1f3529);
  background-position: 0 0, 0 0;
  background-size: 200px, auto;
`;
