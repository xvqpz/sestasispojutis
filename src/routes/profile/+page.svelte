<script>
	import '../layout.css';
    let {data} = $props();
</script>

<svelte:head>
	<title>Profilis | Šeštasis pojūtis</title>
</svelte:head>


<div class="bg-[#292437] max-w-md mx-auto mt-3 p-2 rounded-xl text-[#F8F5F0]">
    <h1 class="text-2xl mt-4 mb-6 px-4">Sveiki, {data.user.name}!</h1>
    <ul class="list-disc list-inside">
        <li class="px-6 py-1"> Jūsų vartotojo vardas: {data.user.username}</li>
        {#if data.user.zodiac}
        <li class="px-6 py-1"> Jūsų zodiako ženklas: {data.user.zodiac}</li>
        {/if}
    </ul> 
</div>

