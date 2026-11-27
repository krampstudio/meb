<script>
  import { onMount } from "svelte";
  import SectionTitle from "../components/SectionTitle.svelte";
  import SocialButton from "../components/SocialButton.svelte";
  import { dict } from "../i18n.js";

  /**
   * Black Friday = the day after the US Thanksgiving (4th Thursday of November).
   * Compute the date for a given year.
   */
  function blackFridayForYear(year) {
    const nov1 = new Date(year, 10, 1);
    const dow = nov1.getDay(); // 0 = Sun … 4 = Thu
    const firstThursday = 1 + ((4 - dow + 7) % 7);
    const fourthThursday = firstThursday + 21; // +3 weeks
    return new Date(year, 10, fourthThursday + 1); // Friday after Thanksgiving
  }

  function nextBlackFriday(from = new Date()) {
    const thisYear = blackFridayForYear(from.getFullYear());
    // Once Black Friday is over, count down to next year's.
    const dayAfter = new Date(thisYear);
    dayAfter.setDate(dayAfter.getDate() + 1);
    if (from.getTime() >= dayAfter.getTime()) {
      return blackFridayForYear(from.getFullYear() + 1);
    }
    return thisYear;
  }

  function isSameDay(a, b) {
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }

  const target = nextBlackFriday();

  const socials = [
    { label: "Instagram", href: "https://www.instagram.com/m.e.b_band" },
    { label: "YouTube", href: "https://www.youtube.com/@meb-band" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61574433269708" },
  ];

  const parts = $state({ d: 0, h: 0, m: 0, s: 0 });
  let playing = $state(false);
  let audio = $state(null);
  let showVideo = $state(false);

  onMount(() => {
    const today = new Date();
    const thisYearBF = blackFridayForYear(today.getFullYear());
    showVideo = isSameDay(today, thisYearBF);
  });

  $effect(() => {
    let raf;
    let alive = true;

    const tick = () => {
      if (!alive) return;
      const now = new Date();
      const diff = Math.max(0, target.getTime() - now.getTime());
      const s = Math.floor(diff / 1000);
      parts.d = Math.floor(s / 86400);
      parts.h = Math.floor((s % 86400) / 3600);
      parts.m = Math.floor((s % 3600) / 60);
      parts.s = s % 60;
      raf = setTimeout(tick, 1000);
    };
    tick();

    return () => {
      alive = false;
      clearTimeout(raf);
    };
  });

  const pad = (n) => String(n).padStart(2, "0");

  function togglePlay() {
    if (!audio) return;
    if (audio.paused) {
      audio.play();
      playing = true;
    } else {
      audio.pause();
      playing = false;
    }
  }

  function onAudioEnded() {
    playing = false;
    // rewind so the next play restarts from the start
    if (audio) audio.currentTime = 0;
  }
</script>

<section id="blackfriday" class="py-24 md:py-40 px-6">
  <div class="max-w-4xl mx-auto text-center">
    <SectionTitle text={$dict.blackfriday.title} />

    {#if showVideo}
      <!-- Black Friday only: embed the new video and link to socials -->
      <p class="mt-12 font-display text-2xl md:text-3xl text-accent-cyan">
        {$dict.blackfriday.itsToday}
      </p>

      <div class="mt-8 mx-auto max-w-2xl w-full aspect-video border border-line">
        <iframe
          class="w-full h-full"
          src="https://www.youtube.com/embed/sT3uaq8gdTA"
          title={$dict.blackfriday.watchDrop}
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>

      <p
        class="mt-12 font-display text-lg md:text-xl tracking-[0.25em] text-fg-dim uppercase"
      >
        {$dict.blackfriday.followUs}
      </p>
      <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
        {#each socials as s (s.label)}
          <SocialButton href={s.href} label={s.label} />
        {/each}
      </div>
    {:else}
      <!-- Countdown -->
      {#if parts.d > 0 || parts.h > 0 || parts.m > 0 || parts.s > 0}
        <p
          class="mt-12 font-mono text-[0.7rem] md:text-xs uppercase tracking-[0.3em] text-accent-cyan"
        >
          {$dict.blackfriday.dropsIn}
        </p>
        <div
          class="mt-5 flex items-end justify-center gap-3 md:gap-6 font-display select-none"
        >
          <div class="flex flex-col items-center">
            <span
              class="text-5xl md:text-7xl leading-none tabular-nums glitch"
              data-text={pad(parts.d)}
            >
              {pad(parts.d)}
            </span>
            <span
              class="mt-2 font-mono text-[0.55rem] md:text-xs uppercase tracking-widest text-fg-dim"
            >
              {$dict.blackfriday.days}
            </span>
          </div>
          <span class="text-3xl md:text-5xl text-fg-dim/40 pb-1">:</span>
          <div class="flex flex-col items-center">
            <span
              class="text-3xl md:text-5xl leading-none tabular-nums text-fg/90"
            >
              {pad(parts.h)}
            </span>
            <span
              class="mt-2 font-mono text-[0.55rem] md:text-xs uppercase tracking-widest text-fg-dim"
            >
              {$dict.blackfriday.hrs}
            </span>
          </div>
          <span class="text-3xl md:text-5xl text-fg-dim/40 pb-1">:</span>
          <div class="flex flex-col items-center">
            <span
              class="text-3xl md:text-5xl leading-none tabular-nums text-fg/90"
            >
              {pad(parts.m)}
            </span>
            <span
              class="mt-2 font-mono text-[0.55rem] md:text-xs uppercase tracking-widest text-fg-dim"
            >
              {$dict.blackfriday.min}
            </span>
          </div>
          <span class="text-3xl md:text-5xl text-fg-dim/40 pb-1">:</span>
          <div class="flex flex-col items-center">
            <span
              class="text-3xl md:text-5xl leading-none tabular-nums text-fg/90"
            >
              {pad(parts.s)}
            </span>
            <span
              class="mt-2 font-mono text-[0.55rem] md:text-xs uppercase tracking-widest text-fg-dim"
            >
              {$dict.blackfriday.sec}
            </span>
          </div>
        </div>
      {/if}

      <!-- Play 25s sample -->
      <button
        onclick={togglePlay}
        class="mt-14 inline-flex items-center gap-3 border border-accent-cyan text-accent-cyan hover:bg-accent-cyan hover:text-bg transition-colors px-6 py-3 font-mono text-xs md:text-sm uppercase tracking-widest"
      >
        {#if playing}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <rect x="2" y="1" width="3" height="12" />
            <rect x="9" y="1" width="3" height="12" />
          </svg>
          <span>{$dict.blackfriday.pause}</span>
        {:else}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <path d="M2 1l11 6-11 6V1z" />
          </svg>
          <span>{$dict.blackfriday.play}</span>
        {/if}
      </button>

      <audio
        bind:this={audio}
        src="/assets/audio/black-friday-sample.mp3"
        preload="metadata"
        onended={onAudioEnded}
      ></audio>
    {/if}
  </div>
</section>