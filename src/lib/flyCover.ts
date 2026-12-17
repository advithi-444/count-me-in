// The design's timings, in milliseconds
const WAIT = 130;
const FLIGHT = 750;
const GIVE_UP = 1600;

// Tapping the passport on Home makes its cover fly to the book on the passport page.
// It is a copy that is removed when it lands, and the real book is hidden until then.
export function flyCover(cover: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const from = cover.getBoundingClientRect();
  const copy = cover.cloneNode() as HTMLElement;
  copy.style.cssText = `position:fixed;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;z-index:99;pointer-events:none;transform-origin:0 0`;
  document.body.append(copy);
  document.documentElement.dataset.flying = "";

  const land = () => {
    copy.remove();
    delete document.documentElement.dataset.flying;
  };
  const end = setTimeout(land, GIVE_UP);

  setTimeout(function fly() {
    if (!copy.isConnected) return;
    const target = [
      ...document.querySelectorAll<HTMLElement>("[data-cover]"),
    ].find((element) => element.offsetParent);
    if (!target) return requestAnimationFrame(fly); // the page is not there yet
    const to = target.getBoundingClientRect();
    copy.animate(
      [
        { transform: "none" },
        {
          transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width}, ${to.height / from.height})`,
        },
      ],
      {
        duration: FLIGHT,
        easing: "cubic-bezier(.45, 0, .2, 1)",
        fill: "forwards",
      },
    ).onfinish = () => {
      clearTimeout(end);
      land();
    };
  }, WAIT);
}
