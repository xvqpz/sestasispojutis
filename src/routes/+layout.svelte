<script>
    import "./layout.css";
    import favicon from "#lib/assets/favicon.svg";
    import Logo from "#lib/assets/Logo.svg";
    import {onMount} from 'svelte';

    let { children, data } = $props();
    let audio = $state();
    let paused = $state(true);
    // svelte-ignore state_referenced_locally
    let volume = $state(data.garsas);
    // svelte-ignore state_referenced_locally
    let lastVolume = data.garsas > 0 ? data.garsas : 0.2;

    const METAI = 60 * 60 *24 * 365;

    function issaugotiGarsa(){
        document.cookie = `garsas=${volume}; Max-Age=${METAI}; Path=/; SameSite=Lax `;
    }

    let isOpen = $state(false);

    function toggleMute() {
        if (volume > 0) {
            lastVolume = volume;
            volume = 0;
        } else {
            volume = lastVolume || 0.4;
        }
        issaugotiGarsa();
    }

    onMount(() => {
    const start = (e) => {

        if (e.target.closest?.('[data-player]')) return;
        if (paused) audio.play().catch(() => {});
    };
    window.addEventListener('pointerdown', start, { once: true });
    window.addEventListener('keydown', start, { once: true });
});

</script>

<audio src="/sestasispojutis.mp3" loop bind:this={audio} bind:paused bind:volume
></audio>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>

<header class="bg-[#10002B] text-[#F8F5F0] p-4 shadow-md print:hidden ">
    <nav class="max-w-6xl mx-auto flex flex-wrap justify-between items-center">
        <a
            href="/"
            class="inline-flex items-center justify-center p-2.5 rounded-xl transition shrink-0"
        >
            <img src={Logo} alt="Logo" class="w-36 md:w-auto max-w-full" /></a
        >
        <div class="flex flex-wrap items-center gap-1 md:gap-4">
            <!-- NUORODOS MATOMOS VISADA NET JEI NERA PRISIJUNGTA -->
            <a href="/signs" class="hover:text-[#d6a4ff] px-4 py-2">Zodiako ženklai</a
            >
            <a href="/secrets" class="hover:text-[#d6a4ff] px-4 py-2">Orakulo paslaptys</a>

            <!-- NUORODOS MATOMOS TIK PRISIJUNGUS -->
            {#if data.user}
                <!-- Dropdown Meniu Pradzia -->
                <!-- https://preline.co/docs/components/dropdown.html kodas naudotas pagal sio tinklapio pavyzdius ir stipriai pakoreguotas-->
                <div class="hs-dropdown relative inline-flex">
                    <button
                        onclick={() => (isOpen = !isOpen)}
                        class="hs-dropdown-toggle group inline-flex items-center justify-center p-1 rounded-full cursor-pointer"
                        type="button"
                        // cia semantiniais tikslais sitie zemiau aria atributai
                        aria-haspopup="menu"
                        aria-expanded={isOpen}
                        aria-label="Vartotojo meniu"
                    >
                        <span
                            class="material-symbols-outlined text-3xl! text-[#F8F5F0] group-hover:text-[#d6a4ff] [font-variation-settings:'FILL'_1,'wght'_600]"
                        >
                            account_circle
                        </span>
                    </button>
                    {#if isOpen}
                    <div
                        class="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-20 min-w-40 bg-[#F8F5F0]  rounded-lg shadow-md text-[#292437]"
                        role="menu" //vel semantika
                        aria-orientation="vertical"
                    >
                        <div class="py-3 px-4 border-b border-gray-300">
                        <p class="text-sm text-gray-500">
                            Prisijungta kaip
                        </p>
                        <p class="text-sm font-medium text-[#292437] truncate">
                            {data.user.name}
                        </p>
                        </div>
<!-- tarpas tarp elementu -->
                        <div class="p-1 space-y-0.5">
                        <a
                            class="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-[#292437] hover:bg-gray-100"
                            href="/profile"
                        >
                            Profilis
                        </a>
                        {#if data.user.role == "admin"}    

                            <a class="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-[#292437] hover:bg-gray-100" href="/admin">
                            Admin panel
                            </a>

                        {/if}
                        <form method="POST" action="/logout">
                            <button
                            type="submit"
                            class="w-full flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-red-600 hover:bg-gray-100 cursor-pointer"
                            >
                            Atsijungti
                            </button>
                        </form>
                        </div>
                    </div>
                    {/if}
                </div>
                <!-- Dropdown Meniu Pabaiga -->



                <!-- NUORODOS MATOMOS TIK NEPRISIJUNGUS -->
            {:else}
                <a href="/login" class="hover:text-[#d6a4ff] px-4 py-2"
                    >Prisijungti</a
                >
                <a
                    href="/register"
                    class="hover:bg-[#d6a4ff] bg-[#8a2be2] px-4 py-2 rounded-lg"
                    >Registruotis</a
                >
            {/if}



            <!-- GARSAS -->
            <div
                class="flex items-center gap-3 ml-2 pl-1.5 pr-4 py-1.5 rounded-full bg-black/60 border-slate-700"
            >
                <button
                    type="button"
                    onclick={() => (paused ? audio.play() : audio.pause())}
                    class="px-2 py-1 cursor-pointer hover:text-[#d6a4ff]"
                    aria-label={paused ? "Groti muzika" : "Sustabdyti muzika"}
                >
                    {#if paused}
                        <svg
                            class="w-4 h-4 translate-x-px"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    {:else}
                        <svg
                            class="w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
                        </svg>
                    {/if}
                </button>

                <button
                    type="button"
                    onclick={toggleMute}
                    aria-label="Nutildyti"
                    class="cursor-pointer hover:text-[#d6a4ff]"
                >
                    {#if volume === 0}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="lucide lucide-volume-x preview-icon w-4 h-4 text-slate-400"
                            ><path
                                d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"
                            /><path d="m16.5 14.5 5-5" /><path
                                d="m16.5 9.5 5 5"
                            /></svg
                        >
                    {:else if volume > 0.5}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="lucide lucide-volume-2 preview-icon w-4 h-4 text-slate-400"
                            ><path
                                d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"
                            /><path d="M16 9a5 5 0 0 1 0 6" /><path
                                d="M19.364 18.364a9 9 0 0 0 0-12.728"
                            /></svg
                        >
                    {:else}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="lucide lucide-volume-1 preview-icon w-4 h-4 text-slate-400"
                            ><path
                                d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"
                            /><path d="M16 9a5 5 0 0 1 0 6" /></svg
                        >
                    {/if}
                </button>

                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    bind:value={volume}
                    onchange={issaugotiGarsa}
                    class="w-24 accent-purple-500"
                    aria-label="garsas"
                />
            </div>
            <!-- Garso pabaiga -->
        </div>
    </nav>
</header>

<main class="stars flex-1 text-white">
    {@render children()}
</main>

<footer class="bg-slate-900 text-slate-300 p-6 print:hidden">
    <div class="max-w-6xl mx-auto flex justify-center items-center gap-4">
        <p class="text-sm text-center">
            &copy; {new Date().getFullYear()} Šeštasis pojūtis. Autoriai: AE, AK, BJG.
            Kontaktai: <a href="mailto:grusaitispovilas@gmail.com" class="underline hover:text-[#d6a4ff]">grusaitispovilas@gmail.com</a>
        </p>
    </div>
</footer>
