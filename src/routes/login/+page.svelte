<script>
	import '../layout.css';
	let {form} =$props();
</script>

<svelte:head>
	<title>Prisijungti | Šeštasis pojūtis</title>
</svelte:head>

<form method="POST" class="card">
	{#if form?.error}
	<p class="text-red-400 text-sm mb-4">{form.error}</p>
	{/if}

	<label for="username">Vartotojo vardas:</label>
	<input style="border-width: 1px" type="text" id="username" name="username" required autocomplete="username" value={form?.username ?? ''}><br><br>

	<label for="password">Slaptažodis:</label>
	<input style="border-width: 1px" type="password" id="password" name="password" required autocomplete="current-password"><br><br>

	<input style="border-width: 1px" type="submit" value="Submit">
</form>