import styled from '@emotion/styled';
import { keyframes, css } from '@emotion/react';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Container = styled.div<{ height: number }>`
  height: ${(p) => p.height}px;
  overflow-y: auto;
  position: relative;
  width: 100%;
  padding: 24px;
  box-sizing: border-box;
  z-index: 1;
`;

export const Inner = styled.div<{ heightPx: number }>`
  position: relative;
  width: 100%;
  height: ${(p) => p.heightPx}px;
`;

export const Item = styled.div<{
  top: number;
  left: number;
  widthPx: number;
  animate?: boolean;
  delayMs?: number;
  animDurationMs: number;
}>`
  position: absolute;
  top: ${(p) => p.top}px;
  left: ${(p) => p.left}px;
  width: ${(p) => p.widthPx}px;
  box-sizing: border-box;
  ${(p) =>
    p.animate
      ? css`
          animation: ${fadeUp} ${p.animDurationMs}ms cubic-bezier(.22,1,.36,1) ${p.delayMs ?? 0}ms both;
        `
      : ''}
`;

export const Message = styled.div`
  text-align: center;
  margin: 12px 0;
`;
