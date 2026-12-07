<script>
	import '../layout.css';
</script>

<svelte:head>
	<title>Apie – Šeštasis pojūtis</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4 md:px-8 pb-16 flex flex-col gap-8">
	<section class="infocard md:flex-col!">
		<h1 class="signheader">Apie projektą</h1>
		<p class="font-[DM+Sans] text-black text-lg">
			Šeštasis pojūtis - mistinė kasdienių horoskopų svetainė. Orakulas kiekvienai dienai paruošia
			prognozes visiems dvylikai zodiako ženklų, kad jūs būtumet pasiruošę dienos nuotykiams.
		</p>
	</section>

	<section class="infocard md:flex-col!" aria-labelledby="komanda">
		<h2 id="komanda" class="signheader">Komanda</h2>
		<ul class="font-[DM+Sans] text-lg flex flex-col gap-2">

				<li><strong>Augustas Eiva</strong></li>
                <li><strong>Adam Kaminski</strong></li>
                <li><strong>Benediktas J. Gelažius</strong></li>
		</ul>
		<p class="font-[DM+Sans] text-lg">
			Kontaktai:
			<a href="mailto:grusaitispovilas@gmail.com" class="underline text-[#8a2be2] break-all">grusaitispovilas@gmail.com</a>
		</p>
	</section>

	<section class="infocard md:flex-col!" aria-labelledby="istekliai">
		<h2 id="istekliai" class="signheader">Naudoti trečiųjų šalių ištekliai</h2>
		<p class="font-[DM+Sans] text-black">
			Visi išoriniai ištekliai naudojami pagal jų licencijas. Visa kita (išdėstymas, stiliai, serverio
			logika, duomenų bazės struktūra, prognozių tekstai) sukurta komandos.
		</p>
		<div class="overflow-x-auto">
			<table class="w-full text-left font-[DM+Sans] text-sm border-collapse">
				<caption class="sr-only">Trečiųjų šalių ištekliai, jų autoriai ir licencijos</caption>
				<thead>
					<tr class="border-b-2 border-[#73608E]">
						<th scope="col" class="py-2 pr-4">Išteklius</th>
						<th scope="col" class="py-2 pr-4">Autorius / šaltinis</th>
						<th scope="col" class="py-2 pr-4">Licencija</th>
						<th scope="col" class="py-2">Kur naudojama</th>
					</tr>
				</thead>
				<tbody>
						<tr class="border-b border-gray-300 align-top">
							<td class="py-2 pr-4">
                               API mėnulio duomenims
							</td>
							<td class="py-2 pr-4"> <a href="https://api.met.no/weatherapi/sunrise/3.0/documentation" class="underline cursor-pointer">MET Norway</a> </td>
							<td class="py-2 pr-4"> <a href="https://creativecommons.org/licenses/by/4.0/" class="underline cursor-pointer">Creative Commons BY 4.0</a></td>
							<td class="py-2">Pradžios puslapio mėnulio fazės gavime (API grąžina kampą, kurį padaliname į dalis ir priskiriame mėnulio fazes)</td>
						</tr>
                        	<tr class="border-b border-gray-300 align-top">
							<td class="py-2 pr-4">
                               Muzika
							</td>
							<td class="py-2 pr-4"> Augustas Eiva, komandos narys </td>
							<td class="py-2 pr-4"> Originalus kūrinys šiam projektui</td>
							<td class="py-2">Muzikos grotuvas antraštėje</td>
						</tr>
                        	<tr class="border-b border-gray-300 align-top">
							<td class="py-2 pr-4">
                            Mėnulio fazių vaizdai (0-7)
							</td>
							<td class="py-2 pr-4"> <a href="https://commons.wikimedia.org/wiki/User:JayTanner/lunar-near-side-phase-set" class="underline cursor-pointer">Jay Tanner, 2014 (Wikimedia Commons)</a> </td>
							<td class="py-2 pr-4"> <a href="https://creativecommons.org/licenses/by/4.0/" class="underline cursor-pointer">CC BY-SA 3.0</a></td>
							<td class="py-2">Pradžios puslapis - mėnulio fazės kortelė (pervadinti failai, vaizdai priartinti)</td>
						</tr>
                            <tr class="border-b border-gray-300 align-top">
							<td class="py-2 pr-4">
                               Logo.svg
							</td>
							<td class="py-2 pr-4"> BJG, komandos narys </td>
							<td class="py-2 pr-4"> Originalus kūrinys šiam projektui </td>
							<td class="py-2">Navigacijos menių logotipas</td>
						</tr>
                        <tr class="border-b border-gray-300 align-top">
							<td class="py-2 pr-4">
                               Ratas.svg
							</td>
							<td class="py-2 pr-4"> BJG, komandos narys </td>
							<td class="py-2 pr-4"> Originalus kūrinys šiam projektui </td>
							<td class="py-2">Pagrindio puslapio foninė nuotrauka</td>
						</tr>
                        <tr class="border-b border-gray-300 align-top">
							<td class="py-2 pr-4">
                               Šriftas - Cormorant SC
							</td>
							<td class="py-2 pr-4"> <a href="https://fonts.google.com/specimen/Cormorant+SC" class="underline cursor-pointer">Christian Thalmann </a> </td>
							<td class="py-2 pr-4"> <a href="https://spdx.org/licenses/OFL-1.1.html" class= "underline cursor-pointer">SIL OFL 1.1</a> </td>
							<td class="py-2">Naudojamas antraštėje</td>
						</tr>
                            <tr class="border-b border-gray-300 align-top">
							<td class="py-2 pr-4">
                               Šriftas - DM Sans
							</td>
							<td class="py-2 pr-4"> <a href="https://fonts.google.com/specimen/DM+Sans?preview.script=Latn" class="underline cursor-pointer">Colophon Foundry</a>  </td>
							<td class="py-2 pr-4"> <a href="https://spdx.org/licenses/OFL-1.1.html" class= "underline cursor-pointer">SIL OFL 1.1 </a></td>
							<td class="py-2">Naudojamas pagrindiniam tekstui</td>
						</tr>
                            <tr class="border-b border-gray-300 align-top">
							<td class="py-2 pr-4">
                               Šriftas - Explora
							</td>
							<td class="py-2 pr-4">  <a href="https://fonts.google.com/specimen/Explora" class="underline cursor-pointer">Robert Leuschke </a>  </td>
							<td class="py-2 pr-4"><a href="https://spdx.org/licenses/OFL-1.1.html" class= "underline cursor-pointer">SIL OFL 1.1</a>  </td>
							<td class="py-2">Naudojamas pradžios puslapio antraštei</td>
						</tr>
                        
                            <tr class="border-b border-gray-300 align-top">
							<td class="py-2 pr-4">
                               Material Symbols 
							</td>
							<td class="py-2 pr-4">  <a href="https://fonts.google.com/icons" class="underline cursor-pointer"> Google </a>  </td>
							<td class="py-2 pr-4"><a href="https://www.apache.org/licenses/LICENSE-2.0" class= "underline cursor-pointer">Apache 2.0</a>  </td>
							<td class="py-2"> Profilio ikona</td>
						</tr>

                            <tr class="border-b border-gray-300 align-top">
							<td class="py-2 pr-4">
                               Font Awesome Free 6.5.2
							</td>
							<td class="py-2 pr-4">  <a href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" class="underline cursor-pointer"> Fonticons, Inc. </a>  </td>
							<td class="py-2 pr-4"><a href="https://creativecommons.org/licenses/by/4.0/" class= "underline cursor-pointer">CC BY 4.0</a>  </td>
							<td class="py-2"> Up ir Down ikoneles</td>
						</tr>
                        <tr class="border-b border-gray-300 align-top">
							<td class="py-2 pr-4">
                              Lucide 
							</td>
							<td class="py-2 pr-4">  <a href="https://lucide.dev/" class="underline cursor-pointer"> Lucide Contributors </a>  </td>
							<td class="py-2 pr-4"><a href="https://lucide.dev/license" class= "underline cursor-pointer">ISC</a>  </td>
							<td class="py-2"> Garso ir editinimo ikonos</td>
						</tr>
				</tbody>
			</table>
		</div>
	</section>

	<section class="infocard md:flex-col!" aria-labelledby="slapukai">
		<h2 id="slapukai" class="signheader">Slapukai</h2>
		<ul class="font-[DM+Sans] text-lg flex flex-col gap-2">
			<li>
				<strong>session</strong> – prisijungimo sesijos identifikatorius (atsitiktinis žetonas).
				Galioja 7 dienas arba iki atsijungimo. Nepasiekiamas JavaScript'ui (HttpOnly).
			</li>
			<li>
				<strong>garsas</strong> – įsimintas muzikos garsumas (skaičius nuo 0 iki 1).
				Galioja 1 metus. Jokių asmens duomenų nesaugo.
			</li>
		</ul>
	</section>


</div>