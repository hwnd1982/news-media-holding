export function computeScrollState(el: HTMLDivElement | null) {
  let useContainerScroll = false;
  if (el && el.scrollHeight > el.clientHeight) useContainerScroll = true;

  let scrollTop: number;
  let viewportHeight: number;
  let containerTopGlobal = 0;

  if (useContainerScroll && el) {
    scrollTop = el.scrollTop;
    viewportHeight = el.clientHeight;
  } else {
    scrollTop = window.scrollY || window.pageYOffset;
    viewportHeight = window.innerHeight;
    if (el) {
      const rect = el.getBoundingClientRect();
      containerTopGlobal = rect.top + (window.scrollY || window.pageYOffset);
    }
  }

  return { useContainerScroll, scrollTop, viewportHeight, containerTopGlobal };
}
