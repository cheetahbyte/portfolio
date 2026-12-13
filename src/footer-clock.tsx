import { createSignal, For, onCleanup, onMount } from "solid-js";

const seconds = Array.from({ length: 60 }, (_, i) => i);
const berlin = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Berlin", timeStyle: "medium",
});

export function FooterClock() {
  return (
    <div class="footer-clock">
      <Clock />
    </div>
  );
}

function Clock() {
  const [now, setNow] = createSignal<Date>();
  const [cursor, setCursor] = createSignal<number>();

  onMount(() => {
    let timer: number;
    function tick() {
      clearTimeout(timer);
      if (document.hidden) return;
      const date = new Date();
      setNow(date);
      timer = window.setTimeout(tick, 1000 - date.getMilliseconds());
    }
    tick();
    document.addEventListener("visibilitychange", tick);
    onCleanup(() => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    });
  });

  function brush(event: PointerEvent & { currentTarget: HTMLDivElement }) {
    if (!event.buttons && !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    setCursor(Math.max(0, Math.min(59, Math.floor((event.clientX - left) * 60 / width))));
  }

  return (
    <div>
      <div class="flex justify-between">
        <span>Local time</span>
        <time class="tabular-nums">{now() ? berlin.format(now()) : "--:--:--"}</time>
      </div>
      <div class="second-wave" aria-hidden="true"
        onPointerMove={brush} onPointerDown={brush}
        onPointerLeave={() => setCursor()} onPointerCancel={() => setCursor()}
        onPointerUp={event => { if (event.pointerType !== "mouse") setCursor(); }}
      >
        <For each={seconds}>{i => {
          const distance = () => Math.abs(i - (cursor() ?? -60));
          const current = () => now()?.getSeconds() ?? -1;
          return <span
            classList={{ elapsed: i < current(), current: i === current(), lit: distance() < 4 }}
            style={{ "--lift": Math.exp(-(distance() ** 2) / 12) }}
          />;
        }}</For>
      </div>
    </div>
  );
}