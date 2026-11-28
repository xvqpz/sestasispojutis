<script>
	import '../layout.css';
	let {form} =$props();
</script>
<h1>Register</h1>

<form method="POST" class="card">
	{#if form?.error}
	<p class="text-red-400 text-sm mb-4">{form.error}</p>
	{/if}
	<label for="name">Name:</label>
	<input style="border-width: 1px" type="text" id="name" name="name" required><br><br>

	<label for="email">Email:</label>
	<input style="border-width: 1px" type="email" id="email" name="email" required><br><br>

	<label for="password">Password:</label>
	<input style="border-width: 1px" type="password" id="password" name="password" required minlength="8"><br><br>

	<label for="DOB">Date of Birth:</label>
	<input style="border-width: 1px" type="date" id="DOB" name="DOB" required max={new Date().toISOString().split('T')[0]} min="1900-01-01"><br><br>

	<input style="border-width: 1px" type="submit" value="Submit">
</form>