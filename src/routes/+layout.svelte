<script>
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import Logo from '#lib/assets/logo.svg';

	let { children, data } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header class="bg-slate-900 text-white p-4 shadow-md">
    <nav class="max-w-6xl mx-auto flex justify-between items-center">
        <a href="/" class="inline-flex items-center justify-center p-2.5 rounded-xl transition">
			<img src={Logo} alt="Logo" class="max-w-full" /></a>
        <div class="flex items-center gap-4">
        {#if data.user}
	        <a href="/profile" class="hover:text-blue-400 px-4 py-2">Profilis</a>
	    <form method="POST" action="/logout">
		    <button type="submit" class="hover:text-blue-400 px-4 py-2 cursor-pointer">Atsijungti</button>
	    </form>
        {:else}
            <a href="/login" class="hover:text-blue-400 px-4 py-2">Prisijungti</a>
            <a href="/register" class="hover:bg-blue-500 bg-blue-600 px-4 py-2 rounded-lg">Registruotis</a>
        {/if}
        </div>
    </nav>
</header>


<main class ="stars flex-1 text-white">
{@render children()}
</main>


    <footer class="bg-slate-900 text-slate-300 p-6">
        <div class="max-w-6xl mx-auto flex   justify-center items-center gap-4">
            <p class="text-sm text-center">&copy; {new Date().getFullYear()} Šeštasis pojūtis.</p>
        </div>
    </footer>
