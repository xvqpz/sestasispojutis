<script>
	import '../layout.css';
	let {form} =$props();
</script>

<svelte:head>
	<title>Registruotis | Šeštasis pojūtis</title>
</svelte:head>

<form method="POST" class="card">
	{#if form?.error}
	<p class="text-red-400 text-sm mb-4">{form.error}</p>
	{/if}
	<label for="name">Vardas:</label>
	<input style="border-width: 1px" type="text" id="name" name="name"  required maxlength="50" value={form?.name ?? ''} ><br><br>

	<label for="username">Vartotojo vardas:</label>
	<input style="border-width: 1px" type="username" name="username" id="username" required minlength="3" maxlength="30" pattern="[A-Za-z0-9_.]+" autocomplete="username" value={form?.username ?? ''}><br><br>

	<label for="password">Slaptažodis:</label>
	<input style="border-width: 1px" type="password" id="password" name="password" required minlength="15" maxlength="100" autocomplete="new-password"><br><br>

	<label for="DOB">Gimimo data:</label>
	<input style="border-width: 1px" type="date" id="DOB" name="DOB" required max={new Date().toISOString().split('T')[0]} min="1900-01-01"><br><br>

	<input style="border-width: 1px" type="submit" value="Submit">
</form>