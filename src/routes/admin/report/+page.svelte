<script>
    import '../../layout.css';
    let { data } = $props();
</script>

<div class="flex justify-center mt-8 print:hidden ">
    <button type="button" onclick={() => window.print()} class="bg-[#d6a4ff] hover:bg-[#e6d6f7] text-[#292437] px-7 py-3.5 rounded text-sm font-medium cursor-pointer">Spausdinti</button>
</div>

<article class="report">
	<h1 class = "text-[18pt] font-bold mb-2">Šeštasis pojūtis – horoskopų ataskaita</h1>
	<p>Visi įrašai duomenų bazėje<br>Sugeneruota: {data.generatedAt}</p>

	<h2 class=" text-[13pt] font-bold mt-6 mb-2 break-after-avoid" >Suvestinė</h2>
	<table class = "report-table">
		<thead><tr><th>Ženklas</th><th>Paskelbta</th><th>Juodraščiai</th><th>Iš viso</th></tr></thead>
		<tbody>
			{#each data.summary as s}
				<tr><td>{s.sign}</td><td>{s.published}</td><td>{s.drafts}</td><td>{s.total}</td></tr>
			{/each}
			<tr class="total">
				<td>Iš viso</td><td>{data.totals.published}</td><td>{data.totals.drafts}</td><td>{data.totals.total}</td>
			</tr>
		</tbody>
	</table>

	<h2 class=" text-[13pt] font-bold mt-6 mb-2 break-after-avoid" >Visi įrašai ({data.totals.total})</h2>
	{#if data.messages.length}
		<table class="report-table">
			<thead><tr><th>Data</th><th>Ženklas</th><th>Būsena</th><th>Tekstas</th></tr></thead>
			<tbody>
				{#each data.messages as m}
					<tr>
                        <td class="whitespace-nowrap">{m.date}</td>
                        <td class="whitespace-nowrap">{m.zodiac}</td>
                        <td class="whitespace-nowrap">{m.status}</td>
                        <td class="whitespace-normal wrap-anywhere">{m.about}</td>
                    </tr>
				{/each}
			</tbody>
		</table>
	{:else}
		<p>Duomenų bazėje įrašų nėra.</p>
	{/if}


	
</article>

