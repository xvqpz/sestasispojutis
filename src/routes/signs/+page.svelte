<script>
    import '../layout.css';
    import { enhance } from '$app/forms';
    import { goto } from '$app/navigation';
    let { data } = $props();
    
</script>

{#snippet votes(s)}
    {#if s.id}
        <form method="POST" action="?date={data.date}&/vote" use:enhance class="flex gap-4 mt-2">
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

   <input
        type="date"
        value={data.date}
        max={data.today}
        onchange={(e) => goto(`?date=${e.currentTarget.value}`)}
        class="datepick"
    />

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
</div>