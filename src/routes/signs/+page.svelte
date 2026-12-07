<script>
    import '../layout.css';
    import { enhance } from '$app/forms';
    import { goto } from '$app/navigation';
    import {page} from '$app/state';
    let { data } = $props();
    

    const voteAction= $derived.by(() => {
        const p = new URLSearchParams(page.url.searchParams);
        for (const k of [...p.keys()]) if (k.startsWith('/')) p.delete(k);
        const s = p.toString();
        return s ? `?${s}&/vote` : '?/vote';
    });
</script>

<svelte:head>
	<title>Zodiako ženklai | Šeštasis pojūtis</title>
</svelte:head>

{#snippet votes(s)}
    {#if s.id}
        <form method="POST" action="{voteAction}" use:enhance class="flex gap-4 mt-2">
            <input type="hidden" name="id" value={s.id} />
            <button name="value" value="up" class:text-green-600={s.myVote === 'up'}>
                <i class="fa-solid fa-arrow-up cursor-pointer"></i> {s.up}
            </button>
            <button name="value" value="down" class:text-red-600={s.myVote === 'down'}>
                <i class="fa-solid fa-arrow-down cursor-pointer"></i> {s.down}
            </button>
        </form>
    {/if}
{/snippet}
  

<!-- PROTOTIPAS ZENKLU APRASU PUSLAPIO -->
 <!-- BUTU GERIAU JEI : -->
  <!-- IMTUME IS DUOMENU BAZES APRASUS ; PARODYTU PRISIJUNGUSIO ASMENS ZENKLA PACIAME VIRSUJE ATSKIRAI IR KITUS LIKUSIUS ZEMIAU -->
<div class="max-w-6xl mx-auto  px-8 pb-16">
    {#if data.loggedIn}
    <form method="GET" class="infocard flex flex-wrap items-end gap-4 mb-6">
        <label class="flex flex-col minitext">Ženklas
            <select name="zodiac" value={data.filters.zodiac} class="datepick mb-0!">
                <option value="">Visi</option>
                {#each data.zodiacs as z}<option value={z}>{z}</option>{/each}
            </select>
        </label>
        <label class="flex flex-col minitext">Nuo
            <input type="date" name="from" value={data.filters.from} max={data.today} class="datepick mb-0!" />
        </label>
        <label class="flex flex-col minitext">Iki
            <input type="date" name="to" value={data.filters.to} max={data.today} class="datepick mb-0!" />
        </label>
        <button class="bg-purple-500 hover:bg-[#e6d6f7] text-[#292437] px-5 py-2.5 mb-2 rounded text-sm font-medium cursor-pointer">
            Ieškoti
        </button>
        {#if data.results}
            <a href="/signs" class=" bg-purple-500 text-[#292437] hover:bg-[#e6d6f7] px-5 py-2.5 rounded text-sm font-medium mb-2">Išvalyti</a>
        {/if}
    </form>
    {/if}

    {#if data.results}
        <!-- PAIEŠKOS REZULTATAI -->
        <section class="flex flex-col gap-6">
            <p class="minitext">Rasta: {data.results.length}</p>
            {#each data.results as r (r.id)}
                <div class="infocard">
                    <div class="flex flex-col self-start">
                        <span class="minitext">{r.date}</span>
                        <h2 class="signheader">{r.name}</h2>
                        <p class="font-[DM+Sans] text-[#73608E] text-xl md:mt-2 wrap-anywhere">{r.description}</p>
                        {@render votes(r)}
                    </div>
                </div>
            {:else}
                <div class="infocard">
                    <p class="font-[DM+Sans] text-[#73608E] text-xl">Pagal pasirinktus kriterijus prognozių nerasta.</p>
                </div>
            {/each}
        </section>
    {:else}
  {#if data.loggedIn}
   <input
        type="date"
        value={data.date}
        max={data.today}
        onchange={(e) => goto(`?date=${e.currentTarget.value}`)}
        class="datepick"
    />
    {:else}
    <p class="minitext">
            Rodomos šiandienos prognozės. <a href="/login" class="underline">Prisijunkite</a>, kad matytumėte ankstesnių dienų archyvą.
        </p>
    {/if}
  <section class="flex flex-col gap-6 scroll-mt-8">
    {#if data.mine}
    <div class="infocard">
        <div class="flex flex-col self-start">
            <span class="minitext">Jūsų zodiako ženklas - {data.date}</span>
            <h2 class="signheader"> {data.mine.name}</h2>
            <p class="font-[DM+Sans] text-[#73608E] text-xl md:mt-2 wrap-anywhere">{data.mine.description}</p>
            {@render votes(data.mine)}
        </div>
    </div>
  {/if}
        <div class="infocard">
            <div class="flex flex-col self-start gap-6">
            {#each data.others as s (s.name)}
            <div>
                <h2 class="signheader"> {s.name}</h2>
                <p class="font-[DM+Sans] text-[#73608E] text-xl md:mt-2 wrap-anywhere">{s.description}</p>
                {@render votes(s)}
            </div>
            {/each}
        </div>
  </div>
  
  </section>
  {/if}
</div>