<script>
	import '../layout.css';
	import { enhance } from '$app/forms';
	let { form } = $props();

	const zodiacs = [
		'Avinas', 'Jautis', 'Dvyniai', 'Vėžys', 'Liūtas', 'Mergelė',
		'Svarstyklės', 'Skorpionas', 'Šaulys', 'Ožiaragis', 'Vandenis', 'Žuvys'
	];
</script>

<form method="POST" class="card" use:enhance>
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