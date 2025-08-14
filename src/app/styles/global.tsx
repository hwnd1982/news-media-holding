import { css, Global } from '@emotion/react';
import { normalize } from 'styled-normalize';

export const GlobalStyles = () => (
  <Global
    styles={css`
      ${normalize}

      * {
        box-sizing: border-box;
      }

      html, body, main {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        font-family: 'Inter', 'Roboto', sans-serif;
        background-color: #16171b;
      }

      body {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-rendering: optimizeLegibility;
        background-color: var(--black-100);
        color: var(--white);
        background-image: url(https://cdn.prod.website-files.com/6674f0c…/6674f0c…_noise-50.avif);
        background-position: 0 0;
        background-size: 200px 200px;
      }

      #root, main {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        width: 100%;
      }

      h1, h2, h3, h4, h5, h6 {
        margin: 0;
        color: #fff;
      }

      p, span, li {
        color: #ddd;
      }

      code, pre, .tag {
        background-color: rgba(255, 255, 255, 0.05);
        color: #ffcb6b;
        padding: 2px 4px;
        border-radius: 4px;
        font-family: 'Fira Code', monospace;
      }
    `}
  />
);