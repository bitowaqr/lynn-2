<template>
  <div class="bg-white">
    <!-- Old website mockup - Website Builder Style circa 2020 - Compact Version -->
    <div class="min-h-full" style="font-family: 'Open Sans', sans-serif">
      <!-- COVID Banner -->
      <div class="bg-yellow-200 text-center py-1.5 text-xs">
        <p class="font-semibold">
          COVID-19 Update: We're open with safety measures. Updated March 2020.
        </p>
      </div>

      <!-- Hero Section with Stock Photo -->
      <div class="relative h-48 bg-pink-100 overflow-hidden">
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="text-center px-6">
            <div class="flex items-center justify-center gap-2 mb-0">
              <div
                class="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center"
              >
                <span class="text-white text-sm">❀</span>
              </div>
              <h1 class="text-2xl font-light text-purple-800">
                Serenity Yoga Studio
              </h1>
            </div>
            <h2 class="text-3xl font-light text-purple-900 mb-0">
              Find Your Inner Peace
            </h2>
            <p class="text-base text-gray-700 mb-4">
              Join us for mindfulness and wellness
            </p>
            <button
              class="bg-purple-600 text-white px-6 py-2 rounded-full text-sm hover:bg-purple-700 transition-colors"
            >
              Get Started Today
            </button>
          </div>
        </div>
        <!-- Stock photo watermark simulation -->
        <div
          class="absolute bottom-2 right-2 text-gray-400 text-[10px] opacity-50"
        >
          Stock Photo ID: 123456789
        </div>
      </div>

      <!-- Content sections -->
      <div class="max-w-6xl mx-auto">
        <!-- Welcome + Services Combined -->
        <div class="text-center py-8 px-4">
          <h2 class="text-2xl font-light text-gray-800 mb-2">
            Welcome to Our Studio
          </h2>
          <div class="w-16 h-0.5 bg-purple-600 mx-auto mb-3"></div>
          <p class="text-sm text-gray-600 max-w-5xl mx-auto mb-6">
            Welcome to Serenity Yoga Studio where we offer traditional yoga
            classes in a peaceful environment. Our studio has been serving the
            community since 2010 with experienced instructors.
          </p>
          <p class="text-sm text-gray-600 max-w-5xl mx-auto mb-6">
            We believe that yoga is for everyone, regardless of age or fitness
            level. Our classes range from gentle beginner sessions to more
            challenging power yoga workouts.
          </p>

          <button
            class="bg-purple-600 text-white px-6 py-2 rounded-full text-sm hover:bg-purple-700 transition-colors mb-2"
          >
            Get Started Today
          </button>

          <!-- Compact Services Grid -->
          <div class="grid grid-cols-3 gap-3 max-w-3xl mx-auto">
            <div
              class="bg-purple-50 p-3 border-2 border-purple-300 rounded-tl-3xl rounded-br-lg"
            >
              <h3 class="font-bold text-lg text-purple-800 mb-0">Hatha Yoga</h3>
              <p class="text-xs text-gray-700 mt-1">For beginners</p>
            </div>
            <div
              class="bg-purple-50 p-4 border-2 border-purple-300 rounded-tr-2xl rounded-bl-2xl"
            >
              <h3 class="font-bold text-base text-purple-800 mb-1">
                Power Yoga
              </h3>
              <p class="text-xs text-gray-700">Build strength & flexibility</p>
            </div>
            <div class="bg-purple-50 p-3 border-2 border-purple-300 rounded">
              <h3 class="font-bold text-lg text-purple-800 mb-0">
                Meditation & Mindfulness
              </h3>
              <p class="text-xs text-gray-700 leading-tight">
                Find inner peace and tranquility through guided meditation
                sessions that help reduce stress and anxiety in your daily life.
              </p>
            </div>
          </div>
        </div>

        <!-- Team section (scroll target) - Compact -->
        <div id="team-section" class="py-8 px-4 bg-gray-50">
          <h2 class="text-xl font-light text-center pe-80 text-gray-800 mb-4">
            Our Instructors
          </h2>
          <div class="grid grid-cols-2 gap-4 max-w-md mx-auto">
            <!-- Instructor 1 - poorly cropped -->
            <div class="bg-white rounded-lg shadow-sm overflow-hidden">
              <div class="h-32 bg-gray-200 overflow-hidden">
                <img
                  src="/teacher_1.png"
                  alt="Sarah Park"
                  class="w-full h-full object-cover scale-[2]"
                />
              </div>
              <div class="p-3 text-center">
                <h3 class="font-semibold text-sm">Sarah Park</h3>
                <p class="text-purple-600 text-xs">Senior Instructor</p>
              </div>
            </div>

            <!-- Instructor 2 - missing image -->
            <div class="bg-white rounded-lg shadow-sm overflow-hidden">
              <div class="h-32 bg-gray-100 flex items-center justify-center">
                <div class="text-gray-400 text-center">
                  <svg
                    class="w-12 h-12 mx-auto"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <p class="text-[10px]">Photo soon</p>
                </div>
              </div>
              <div class="p-3 text-center">
                <h3 class="font-semibold text-sm">Anna Simon</h3>
                <p class="text-purple-600 text-xs">Yoga Therapist</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Schedule section - Compact -->
        <div class="py-8 px-4">
          <h2 class="text-xl font-light text-center text-gray-800 mb-4">
            Class Schedule
          </h2>
          <div class="bg-purple-50 rounded-lg p-6 text-center max-w-md mx-auto">
            <span class="text-3xl block mb-2">📅</span>
            <h3 class="text-lg font-semibold text-gray-700 mb-1">
              Coming Soon!
            </h3>
            <p class="text-sm text-gray-600">Check back later</p>
            <p class="text-xs text-gray-500 mt-2">info@myserenityyoga.de</p>
            <p class="text-xs text-gray-500">Alllestr. 42, 44793 Bochum</p>
            <p class="text-xs text-gray-500">+49 234 5678 90</p>
          </div>
        </div>

        <!-- Simple CTA -->
        <div class="bg-purple-600 text-white py-6 px-4 text-center mx-4">
          <h2 class="text-xl font-light mb-2">Ready to Start?</h2>
          <p class="text-sm mb-3 opacity-90">First class free!</p>
          <button
            class="bg-white text-purple-600 px-6 py-2 rounded-full text-sm font-semibold"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
/* Import Open Sans font */
@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap');
</style>
