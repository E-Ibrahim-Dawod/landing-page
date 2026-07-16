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
                    class="w-full max-w-lg rounded-2xl shadow-xl transition-all duration-300 hover:-translate-y-2"
                    >

                </div>
            </div>

        </div>

    </section>

    </main>
`;
