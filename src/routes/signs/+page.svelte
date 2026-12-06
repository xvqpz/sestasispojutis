<script>
	import '../layout.css';
    let {data} = $props();

</script>
  

<!-- PROTOTIPAS ZENKLU APRASU PUSLAPIO -->
 <!-- BUTU GERIAU JEI : -->
  <!-- IMTUME IS DUOMENU BAZES APRASUS ; PARODYTU PRISIJUNGUSIO ASMENS ZENKLA PACIAME VIRSUJE ATSKIRAI IR KITUS LIKUSIUS ZEMIAU -->
<div class="max-w-6xl mx-auto  px-8 pb-16">

  <section class="flex flex-col gap-6 scroll-mt-8">
  {#if data.mine}
    <div class="infocard">
        <div class="flex flex-col self-start">
            <span class="minitext">Jūsų zodiako ženklas - {data.date}</span>
            <h2 class="signheader"> {data.mine.name}</h2>
            <p class="font-[DM+Sans] text-[#73608E] text-xl md:mt-2 wrap-anywhere">{data.mine.description}</p>
        </div>
    </div>
  {/if}
        <div class="infocard">
            <div class="flex flex-col self-start gap-6">
            {#each data.others as s (s.name)}
            <div>            
                <h2 class="signheader"> {s.name}</h2>
            <p class="font-[DM+Sans] text-[#73608E] text-xl md:mt-2 wrap-anywhere">{s.description}</p>
            </div>
            {/each}


        </div>
  </div>
  
  </section>
</div>