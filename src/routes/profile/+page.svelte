<script>
	import '../layout.css';
    let {data} = $props();
</script>




<div class="bg-slate-800 max-w-md mx-auto mt-3 p-2 rounded-xl text-white">
    <h1 class="text-2xl mt-2 mb-6">Sveiki, {data.user.name}!</h1>
    <ul class="list-disc list-inside">
        <li class="px-6"> El. paštas: {data.user.email}</li>
        <li class="px-6"> Gimimo Data: {data.user.dobDate}</li>
    </ul> 
</div>

