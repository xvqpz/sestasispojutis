<script>
	import '../layout.css';
	let {form} =$props();
</script>
<h1>Login</h1>

<form method="POST" class="card">
	{#if form?.error}
	<p class="text-red-400 text-sm mb-4">{form.error}</p>
	{/if}

	<label for="email">Email:</label>
	<input style="border-width: 1px" type="email" id="email" name="email" required><br><br>

	<label for="password">Password:</label>
	<input style="border-width: 1px" type="password" id="password" name="password" required><br><br>

	<input style="border-width: 1px" type="submit" value="Submit">
</form>