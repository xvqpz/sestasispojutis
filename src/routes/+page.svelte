
<script>
  import { getZodiac } from '#lib/zodiac.js';
  import { uniqueSigns } from '#lib/zodiac.js';
  let { data } = $props();
  //is profilio paimta
  const dob = $derived(data.user?.DOB ? new Date(data.user.DOB) : null);


const moonPhase= $derived(
  data.moon ?? {title: 'NEŽINOMA', content: 'Debesys pamaišė orakului'}
)
const prevIndex = $derived(moonPhase.index !== undefined ? (moonPhase.index + 7) % 8 : null);
const nextIndex = $derived(moonPhase.index !== undefined ? (moonPhase.index + 1) % 8 : null)
    let dailySign = $derived({ //derived tam kad jei netycia zmogus pakeicia savo gimimo data tai zodiakas irgi kartu pasikeistu
    date: new Date().toISOString().slice(0, 10),
    sign: dob ? getZodiac(dob) : 'AVINAS', //jei neprisijunges matys avino zodiaka
    content: 'Geriu arbata valgau sumustini'
  });
  import Ratas from '#lib/assets/ratas.svg';

  // butu gerai atskirti js ir pagrindini html i atskirus failus
  // dabar zodiako suderinamumas yra random :)
      let result = $state(null); //$state padaro reactive reiksme, tada spaudinejant vis pasikeicia puslapyje reiksme 
      function calculateComp() {
        const select1 = document.getElementById('zodiako-zenklas');
        const select2 = document.getElementById('zodiako-zenklas2');
        const prcnt = Math.floor(Math.random() * 101);
        result = `Jūsų zodiako ženklų ${select1.value} ir ${select2.value} suderinamumas yra ${prcnt}%`;
      }


</script>

<p>{data.status}</p>


<div class="max-w-6xl mx-auto  px-8 pb-16">



  <!-- HERO -->
  <section class="relative min-h-130 flex items-center justify-center text-center">
    <img 
    src={Ratas}
    alt="Zodiako zenklu ratas" 
    class="absolute w-125 h-125 object-contain blur-[6px] pointer-events-none select-none" />  
    <!-- //https://notchtools.com/css-text-glow-generator Nuostabus tinklapis! -->
    <h1 class="relative font-['Explora',cursive] text-7xl md:text-[7.5rem] font-bold leading-[1.1] text-[#d6a4ff] drop-shadow-[0_0_20px_rgba(182,102,255,0.4)]">
      Atrask savo<br />šeštąjį pojūtį.
    </h1>

    <!-- dabar neveikia, galvoju gal padaryt kad nukeltu i tame paciame puslapyje esanti horoskopa, ARBA sukurti nauja puslapi kuriame daug horoskopu -->
    <a href="/" class="absolute bottom-6 right-0 bg-[#d6a4ff] hover:bg-[#e6d6f7] text-[#292437] px-7 py-3.5 rounded text-sm font-medium items-center transition duration-200 hover:-translate-y-0.5">  
      Dienos horoskopas</a>
  </section>





  <!--"KORTELES SU MENULIO FAZE IR ZODIAKU SIANDIENOS IR ORAKULO PROGNOZE"-->
  <!-- REIKIA SURASTI API KURIS DUODA MENULIO FAZES arbaaaa DUOMENU BAZEJE SUDARYTI variantus -->
  <section class="flex flex-col gap-6 scroll-mt-8">


    
    <!-- menulio faze -->
    <div class="infocard items-center">
      <div class="flex flex-col self-start">
        <span class="minitext">Šiandienos mėnulio fazė</span>
        <h2 class="font-['Cormorant_SC'] text-4xl font-normal tracking-wide text-[#292437]">
          {moonPhase.title}</h2>
      </div>  
{#if moonPhase.index !== undefined}

  <div class="flex items-center gap-4 shrink-0">
    <div class="w-20 h-20 rounded-full overflow-hidden blur-xs pointer-events-none select-none">
      <img src="/moon/Phase-{prevIndex}.jpg" alt="" class="w-full h-full object-cover scale-110">
    </div>

    <div class="w-35 h-35 rounded-full overflow-hidden pointer-events-none select-none">
      <img src="/moon/Phase-{moonPhase.index}.jpg" alt={moonPhase.title} class="w-full h-full object-cover scale-110">
    </div>

    <div class="w-20 h-20 rounded-full overflow-hidden blur-xs pointer-events-none select-none">
      <img src="/moon/Phase-{nextIndex}.jpg" alt="" class="w-full h-full object-cover scale-110  ">
    </div>
  </div>

{/if}
      <div>
        <p class="font-[DM+Sans] text-[#73608E] text-xl md:text-right max-w-40">{moonPhase.content}</p>
      </div>
    </div>

    <!-- Zodiako ženklo kortelė -->
    <div class="infocard items-start min-h-30">
      <div>
        <span class="minitext">{dailySign.date}</span>
        <p class="font-[DM+Sans] text-[#73608E] text-xl md:text-left max-w-40">{dailySign.content}</p>
      </div>
      <div>
        <h2 class="font-['Cormorant_SC'] text-4xl font-normal tracking-wide text-[#292437]">
          {dailySign.sign}
        </h2>
      </div>
    </div>

    <!-- ORAKULO PROGNOZE  ^_^-->
    <h2 class = "font-['Cormorant_SC'] text-4xl font-normal tracking-wide text-[#F8F5F0] px-2"> Ženklų suderinamumas</h2>
    <!-- REIKIA logikos :) veliau pridesiu :) -->
     
    <div class="infocard items-start min-h-20">

      <form class="flex flex-col md:flex-row items-start md:items-center gap-4 text-color-[#292437]">
      <p class = "flex flex-col items-left">
        <label for="zodiako-zenklas" class="text-sm font-medium text-[#73608E]">Pasirinkite savo zodiako ženklą:</label>
        <select id="zodiako-zenklas" name="zodiako-zenklas" class ="text-[#292437] font-[DM+Sans]">
          {#each uniqueSigns as sign}
            <option value={sign}>{sign}</option>
          {/each}
        </select>
      </p>
      <span class="mx-2 text-xl text-[#292437] md:mt-5">+</span>
      <p class = "flex flex-col items-left">
        <label for="zodiako-zenklas2" class="text-sm font-medium text-[#73608E]">Pasirinkite savo partnerio zodiako ženklą:</label>
        <select id="zodiako-zenklas2" name="zodiako-zenklas2" class ="text-[#292437] font-[DM+Sans]">
          {#each uniqueSigns as sign}
          <option value={sign}>{sign}</option>
          {/each} 
        </select>
      </p>
      </form>
      <button
      type = "button"
      onclick={calculateComp} 
      class=" bg-[#d6a4ff] hover:bg-[#e6d6f7] text-[#292437] px-7 py-3.5 rounded text-sm font-medium items-center transition duration-200 hover:-translate-y-0.5 cursor-pointer">  
        Klausti Orakulo
      </button>
      <!-- rezultatas -->
        <p class="font-[DM+Sans] text-[#73608E] text-xl text-left">{result}</p>
      </div>

  </section>
</div>


