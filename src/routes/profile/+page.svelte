<script>
    import { getZodiac } from '#lib/zodiac.js';
	import '../layout.css';
    let {data} = $props();

    const dob = $derived(data.user.DOB ? new Date(data.user.DOB) : null);
</script>




<div class="bg-[#292437] max-w-md mx-auto mt-3 p-2 rounded-xl text-[#F8F5F0]">
    <h1 class="text-2xl mt-4 mb-6 px-4">Sveiki, {data.user.name}!</h1>
    <ul class="list-disc list-inside">
        <li class="px-6 py-1"> El. paštas: {data.user.email}</li>
        {#if dob}
        <li class="px-6 py-1"> Gimimo Data: {dob.toISOString().slice(0,10)}</li>
        <li class="px-6 py-1"> Jūsų zodiako ženklas: {getZodiac(dob)}</li>
        {/if}
    </ul> 
</div>

