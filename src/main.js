import "./style.css";
import laptopImg from "./assets/laptopImg.png";
document.querySelector("#app").innerHTML = `
<header class="border-b border-gray-200">

    <div class="mx-auto max-w-7xl px-6">

        <nav class="flex h-20 items-center justify-between">

            <a href="/" class="text-2xl font-bold tracking-tight">
            Landify
            </a>

                <ul class="hidden md:flex items-center gap-8">
                    <li>
                    <a class="text-gray-700 font-medium transition-colors duration-300 hover:text-blue-600" href="#">Feature</a>
                    </li>
                    <li>
                    <a class="text-gray-700 font-medium transition-colors duration-300 hover:text-blue-600" href="#">Pricing</a>
                    </li>
                    <li>
                    <a class="text-gray-700 font-medium transition-colors duration-300 hover:text-blue-600" href="#">About</a>
                    </li>
                    <li>
                    <a class="text-gray-700 font-medium transition-colors duration-300 hover:text-blue-600" href="#">Contact</a>
                    </li>
                </ul>

                    <a href="#" class="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700 transition-all duration-300"> 
                    Get Started
                    </a>

        </nav>

    </div>

</header>

<main>

    <section class="pt-8 pb-15">

        <div class="mx-auto max-w-7xl px-6">

            <div class="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            
                <div>

                    <span class="inline-flex items-center gap-2 rounded-full bg-blue-100 text-blue-700  px-4 py-2 text-sm font-medium">
                    New Release v2.0 🚀
                    </span>

                    <h1 class="text-4xl lg:text-6xl font-extrabold max-w-2xl mt-6">
                    Build beautiful landing pages faster
                    </h1>

                    <p class="max-w-lg mt-2 font-normal text-lg lg:text-xl text-slate-600 leading-8">
                    Build modern, responsive landing pages with clean code,
                    reusable components, and a workflow used by professional
                    Front-End developers.
                    </p>

                    <div class="flex mt-8 gap-4 ">

                        <button class="bg-blue-600 text-white px-6 py-3 rounded-xl hover:cursor-pointer hover:scale-105 hover:bg-blue-700 transition-all duration-300">
                        Get Started
                        </button>

                        <button class="bg-white border-gray-300 border-2 px-6 py-3 hover:cursor-pointer rounded-xl hover:scale-105 transition-all duration-300">
                        Learn More
                        </button>

                    </div>

                </div>

                <div class="flex justify-center">

                    <img 
                    src="${laptopImg}"
                    alt="Dashboard Preview"
                    class="w-full max-w-lg rounded-2xl shadow-2xl transition-all duration-400 hover:-translate-y-2"
                    >

                </div>
            </div>

        </div>

    </section>

    <section class="py-24">

        <div class="mx-auto max-w-2xl text-center">

            <span class="text-xl font-bold uppercase tracking-[0.25em] text-blue-600">features</span>

            <h2 class="text-3xl lg:text-5xl font-bold mt-4v leading-tight">
            Everything you need to build modern landing pages
            </h2>

            <p class="text-lg text-slate-600 leading-8 mt-6 max-w-2xl">
            Build faster with reusable components and responsive design.
            </p>

        </div>

        <div class="mx-auto max-w-7xl mt-16 grid gap-6 lg:grid-cols-3">
        <article class="bg-white rounded-2xl p-8 border  transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">

            <span class="w-12 h-12 inline-flex items-center justify-center rounded-full bg-blue-200 ">
                <svg class="w-6 h-6 text-blue-700" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>
                </svg>
            </span>

            <h3 class="text-xl font-semibold mt-6">
                Lightning Fast
            </h3>

            <p class=" mt-2 font-normal text-base  text-slate-600 leading-7">
                Build and launch pages in minutes with an optimized workflow and clean code.
            </p>


        </article>

            <article class="bg-white rounded-2xl p-8 border  transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">

            <span class="w-12 h-12 inline-flex items-center justify-center rounded-full bg-blue-200 ">
                <svg class="w-6 h-6v text-blue-700" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ><path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"/><path d="M10 19v-3.96 3.15"/><path d="M7 19h5"/><rect width="6" height="10" x="16" y="12" rx="2"/>
                </svg>
            </span>

            <h3 class="text-xl font-semibold mt-6">
                Fully Responsive
            </h3>

            <p class=" mt-2 font-normal text-base  text-slate-600 leading-7">
                Deliver a seamless experience across desktops, tablets, and mobile devices.
            </p>


        </article>

            <article class="bg-white rounded-2xl p-8 border  transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">

            <span class="w-12 h-12 inline-flex items-center justify-center rounded-full bg-blue-200 ">
                <svg class="w-6 h-6 text-blue-700" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ><path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"/><rect x="14" y="2" width="8" height="8" rx="1"/>
                </svg>
            </span>

            <h3 class="text-xl font-semibold mt-6">
                Reusable Components
            </h3>

            <p class=" mt-2 font-normal text-base  text-slate-600 leading-7">
                Reuse clean, modular components to build faster and maintain projects with ease.
            </p>


        </article>

        </div>

    </section>

</main>
`;
