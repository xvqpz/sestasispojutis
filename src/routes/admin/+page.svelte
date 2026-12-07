<script>
	import '../layout.css';
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation'
	let { form, data } = $props();
	let editing = $state(null);

	const zodiacs = [
		'Avinas', 'Jautis', 'Dvyniai', 'Vėžys', 'Liūtas', 'Mergelė',
		'Svarstyklės', 'Skorpionas', 'Šaulys', 'Ožiaragis', 'Vandenis', 'Žuvys'
	];
</script>

{#snippet editForm(p)}
<form method="POST" action="?/update" class="flex flex-col gap-2 flex-1"
		use:enhance={() => async ({ result, update }) => {
			await update({ reset: false });
			if (result.type === 'success') editing = null;
		}}>
		<input type="hidden" name="id" value={p.id} />

		<div class="flex flex-wrap gap-2">
			<select name="zodiac" value={p.zodiac} class="px-3 py-1.5 rounded-lg bg-slate-700 text-sm">
				{#each zodiacs as z}<option value={z}>{z}</option>{/each}
			</select>
			<input type="date" name="date" value={p.date ?? ''} class="px-3 py-1.5 rounded-lg bg-slate-700 text-sm" />
		</div>

		<textarea name="about" rows="4" maxlength="500" value={p.about}
			class="px-3 py-2 rounded-lg bg-slate-700 text-sm"></textarea>

		{#if form?.editError && form?.editId === p.id}
			<p class="text-red-400 text-sm">{form.editError}</p>
		{/if}

		<div class="flex gap-2">
			<button class="px-3 py-1.5 rounded-lg bg-purple-700 hover:bg-purple-600 text-sm cursor-pointer">Išsaugoti</button>
			<button type="button" onclick={() => (editing = null)}
				class="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-sm cursor-pointer">Atšaukti</button>
		</div>
	</form>
{/snippet}


<div class= "max-w-6xl mx-auto p-6 grid gap-20 md:grid-cols-2 items-start">
<div class="flex flex-col gap-4">
<form method="POST" action="?/save" class="card w-full max-w-none mx-0 mt-0" use:enhance>
	{#if form?.error}
		<p class="text-red-400 text-sm mb-4">{form.error}</p>
	{/if}
	{#if form?.success}
		<p class="text-green-400 text-sm mb-4">Išsaugota!</p>
	{/if}

	<label for="zodiac">Zodiako ženklas:</label>
	<select style="border-width: 1px" id="zodiac" name="zodiac" required>
		<option value="" disabled selected>Pasirinkite...</option>
		{#each zodiacs as sign}
			<option value={sign}>{sign}</option>
		{/each}
	</select><br><br>

	<label for="about">Pranešimas</label><br>
	<textarea style="border-width: 1px" id="about" name="about" rows="4" maxlength="500"
		placeholder="Ką sako žvaigždės, Orakulai?"></textarea><br><br>

	<label for="date">Pranešimo data:</label>
	<input style="border-width: 1px" type="date" id="date" name="date"><br><br>

	<input style="border-width: 1px" type="submit" value="Submit">
</form>
	<button
		type="submit"
		onclick={() => goto('/admin/report')}
		class="self-center  bg-[#d6a4ff] hover:bg-[#e6d6f7] text-[#292437] px-7 py-3.5 rounded text-sm font-medium transition duration-200 hover:-translate-y-0.5 cursor-pointer">

		Ataskaita spausdinimui
	</button>
</div>


<section class =" bg-slate-900 rounded-xl p-6 text-white">
<div class="mb-6 pb-6 border-b border-slate-700">
        <div class="flex items-center justify-between gap-3 mb-3">
            <h2 class="text-xl">Eilė ({data.drafts.length})</h2>

            {#if data.drafts.length > 0}
                <form
                    method="POST"
                    action="?/publish"
                    use:enhance
                    onsubmit={(e) => {
                        if (!confirm(`Paskelbti ${data.drafts.length} prognozes?`)) e.preventDefault();
                    }}
                >
                    <button type="submit" class="px-3 py-1.5 rounded-lg bg-purple-700 hover:bg-purple-600 text-sm cursor-pointer">
                        Paskelbti viską
                    </button>
                </form>
            {/if}
        </div>

        {#if form?.published !== undefined}
            <p class="text-green-400 text-sm mb-3">Paskelbta: {form.published}</p>
        {/if}

        {#if data.drafts.length === 0}
            <p class="text-slate-400 text-sm">Eilė tuščia.</p>
        {:else}
            <ul class="flex flex-col gap-2">
                {#each data.drafts as d (d.id)}
                    <li class="bg-slate-800 rounded-lg p-3 flex items-start gap-3">
					 {#if editing == d.id}
						{@render editForm(d)}
					 {:else}
                        <div class="flex-1">
                            <h3 class="font-semibold text-purple-300">
                                {d.zodiac}
                                <span class="text-slate-400 text-xs font-normal">{d.date ?? 'be datos'}</span>
                            </h3>
                            <p class="text-slate-200 text-sm whitespace-pre-wrap">{d.about}</p>
                        </div>
						<button type="button" aria-label="Redaguoti" onclick={() => (editing = d.id)} class="text-slate-400 hover:text-purple-600 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-pen preview-icon"><path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z"/></svg> </button>
                        <form method="POST" action="?/remove" use:enhance>
                            <input type="hidden" name="id" value={d.id} />
                            <button type="submit" aria-label="Ištrinti" class="text-slate-400 hover:text-red-400 cursor-pointer">✕</button>
                        </form>
						{/if}
                    </li>
                {/each}
            </ul>
        {/if}

	</div>
	<div class ="flex flex-wrap items-center gap-3 mb-4">

		<a href="?date={data.prev}" aria-label="Ankstesne diena" class= "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700">{data.prev}</a>

		<input
			type="date"
			value={data.selected}
			onchange={(e) =>{
				const v = e.currentTarget.value;
				if (v) goto(`?date=${v}`, { reset: false });
			}}
		class= "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700"/>

		<a href="?date={data.next}" aria-label="Ankstesne diena" class= "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700">{data.next}</a>

		{#if !data.isToday}
		 <a href="?" class="shrink-0 whitespace-nowrap  px-3 py-1.5 rounded-lg bg-purple-700 hover:bg-purple-600 text-sm">Šiandien</a>
		{/if}
	</div>
	<h2 class="text-xl mb-4">
		{data.isToday ? 'Šiandienos' : data.selected} prognozės
	</h2>
	{#if data.messages.length === 0}
        <p class="text-slate-400">Šiai dienai prognozių nėra.</p>
	{:else}
	<ul class= "flex flex-col gap-3">
		{#each data.messages as p (p.id)}
		<li class="bg-slate-800 rounded-lg p-4 flex items-start gap-3">
		{#if editing == p.id}
			{@render editForm(p)}
		{:else}
			<div class="flex-1">
			<h3 class="font-bold text-purple-700" > {p.zodiac} </h3>
			<p class="text-slate-200 whitespace-pre-wrap wrap-anywhere">{p.about}</p>
		</div>
		<button type="button" aria-label="Redaguoti" onclick={() => (editing = p.id)} class="text-slate-400 hover:text-purple-600 cursor-pointer"> <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-pen preview-icon"><path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z"/></svg> </button>
		<form method="POST" action="?/remove" use:enhance={({cancel}) => {if (!confirm('Ištrinti paskelbtą prognozę?')) cancel(); }}>
		<input type="hidden" name="id" value={p.id} />
		<button type="submit" aria-label="Istrinti" class ="text-slate-400 hover:text-red-400 cursor-pointer">X</button>
		</form>
		{/if}
		</li>
	{/each}
	</ul>
	{/if}



</section>

<section class="md:col-span-2 bg-slate-900 rounded-xl p-6 text-white">
	<h2 class="text-xl mb-4">Vartotojai ({data.users.length})</h2>

	{#if form?.roleError}
		<p class="text-red-400 text-sm mb-3">{form.roleError}</p>
	{/if}
	{#if form?.roleSaved}
		<p class="text-green-400 text-sm mb-3">Rolė pakeista.</p>
	{/if}

	<ul class="flex flex-col gap-2">
		{#each data.users as u (u.id)}
			<li class="bg-slate-800 rounded-lg p-3 flex flex-wrap items-center gap-3">
				<div class="flex-1 min-w-48">
					<h3 class="font-semibold text-purple-300">{u.name}</h3>
					<p class="text-slate-400 text-sm">{u.email} · {u.zodiac}</p>
				</div>

				{#if u.id === data.me}
					<span class="text-sm text-slate-400">{u.role} (jūs)</span>
				{:else}
					<form method="POST" action="?/setRole" use:enhance class="flex items-center gap-2">
						<input type="hidden" name="id" value={u.id} />
						<select name="role" value={u.role}
							onchange={(e) => e.currentTarget.form.requestSubmit()}
							class="px-3 py-1.5 rounded-lg bg-slate-700 text-sm cursor-pointer">
							<option value="user">user</option>
							<option value="admin">admin</option>
						</select>
					</form>
				{/if}
			</li>
		{/each}
	</ul>
</section>

</div>