<script>
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import Logo from '#lib/assets/logo.svg';

	let { children, data } = $props();
    let audio = $state();
    let paused = $state(false);
    let volume = $state(0.4);

    let lastVolume =0.4

    function toggleMute(){
        if (volume > 0){
            lastVolume = volume;
            volume= 0;
        } else{
            volume = lastVolume || 0.4;
        }
    }

</script>

<audio src="/sestasispojutis.wav" loop bind:this={audio} bind:paused bind:volume></audio>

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
        <div class="flex items-center gap-3 ml-2 pl-1.5 pr-4 py-1.5 rounded-full bg-black/60 border-slate-700 ">
            <button type ="button" onclick={() => (paused ? audio.play() : audio.pause())} class="px-2 py-1 cursor-pointer hover:text-blue-400" aria-label={paused ? 'Groti muzika' : 'Sustabdyti muzika'} >
            {#if paused}
            <svg class="w-4 h-4 translate-x-px" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
            </svg>
        {:else}
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
            </svg>
        {/if}
            </button>

            <button type="button" onclick={toggleMute} aria-label="Nutildyti" class="cursor-pointer hover:text-white">
        {#if volume === 0}
        
        <svg xmlns="http://www.w3.org/2000/svg"  width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-x preview-icon w-4 h-4 text-slate-400"><path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"/><path d="m16.5 14.5 5-5"/><path d="m16.5 9.5 5 5"/></svg>
        {:else if volume > 0.5}
         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-2 preview-icon w-4 h-4 text-slate-400"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>
        {:else}
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-1 preview-icon w-4 h-4 text-slate-400"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/></svg>
        {/if}    
            </button>
        
            <input type="range" min="0" max="1" step="0.01" bind:value={volume} class="w-24 accent-purple-500" aria-label="garsas" />


        </div>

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
