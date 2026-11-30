<script>
    import { getZodiac } from '#lib/zodiac.js';
	import '../layout.css';
    let {data} = $props();

    const dob = $derived(data.user.DOB ? new Date(data.user.DOB) : null);
</script>
  

<!-- PROTOTIPAS ZENKLU APRASU PUSLAPIO -->
 <!-- BUTU GERIAU JEI : -->
  <!-- IMTUME IS DUOMENU BAZES APRASUS ; PARODYTU PRISIJUNGUSIO ASMENS ZENKLA PACIAME VIRSUJE ATSKIRAI IR KITUS LIKUSIUS ZEMIAU -->
<div class="max-w-6xl mx-auto  px-8 pb-16">

  <section class="flex flex-col gap-6 scroll-mt-8">
  
    <div class="infocard">
        <div class="flex flex-col self-start">
            <span class="minitext">Jūsų zodiako ženklas</span>
            <h2 class="signheader"> Vėžys</h2>
            <p class="font-[DM+Sans] text-[#73608E] text-xl md:mt-2">Turi dvi žnyples...</p>

            <h2 class="signheader"> Ožiaragis</h2>
            <p class="font-[DM+Sans] text-[#73608E] text-xl md:mt-2">Turi du ragus...Turi du ragus...Turi du ragus...Turi du ragus...Turi du ragus...Turi du ragus...Turi du ragus...Turi du ragus...</p>

            <h2 class="signheader"> Kitas ženklas</h2>
            <p class="font-[DM+Sans] text-[#73608E] text-xl md:mt-2">Pats nuostabiausias</p>

        </div>


  </div>
  
  </section>
</div>