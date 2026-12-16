<script setup>
import { ref } from 'vue'

const openFaq = ref(null)

const toggleFaq = (index) => {
  openFaq.value = openFaq.value === index ? null : index
}

// Structured data (schema.org) so search engines can show the organization's
// name, logo and official social profiles. Links match the site footer.
const siteUrl = 'https://lyrasocialgroup.tech'
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': siteUrl + '/#organization',
      name: 'Lyra Social Group',
      url: siteUrl + '/',
      logo: siteUrl + '/logo.png',
      email: 'contactme@Lyrasocialgroup.tech',
      description: 'Join Lyra Social Group, where global connections and immersive digital experiences come to life. Participate in virtual events, share your ideas, and be part of a vibrant online community.',
      sameAs: [
        'https://discord.gg/3dSeCq47nc',
        'https://www.youtube.com/@LyraSocialGroup',
        'https://www.instagram.com/lyrasocialgroup',
        'https://x.com/lyrasocialgroup',
        'https://www.twitch.tv/lyrasocialgroup'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': siteUrl + '/#website',
      name: 'Lyra Social Group',
      url: siteUrl + '/',
      publisher: { '@id': siteUrl + '/#organization' }
    }
  ]
}

useHead({
  script: [
    {
      type: 'application/ld+json',
      key: 'lsg-structured-data',
      innerHTML: JSON.stringify(structuredData)
    }
  ]
})
</script>

<template>
  <div class="space-y-20 py-6">
    <!-- Hero Section -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto px-4">
      <!-- Left: Logo / Graphic Card -->
      <div class="p-8 rounded-2xl bg-[#13131a] lsg-glow-border flex flex-col items-center justify-center relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-tr from-[#A033ED]/20 to-transparent pointer-events-none"></div>
        <picture class="block w-full max-w-sm">
          <source srcset="/logo-768.webp" type="image/webp" />
          <img src="/logo.png" alt="Lyra Social Group Logo" width="1536" height="1024" fetchpriority="high" decoding="async" class="w-full h-auto max-w-sm object-contain drop-shadow-[0_0_25px_rgba(160,51,237,0.4)]" />
        </picture>
      </div>

      <!-- Right: Value Proposition -->
      <div class="space-y-6">
        <h1 class="text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Connecting Worlds, <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#A033ED] to-purple-400">Inspiring Creativity</span>
        </h1>
        <p class="text-gray-300 text-lg leading-relaxed">
          Join Lyra Social Group, where global connections and immersive digital experiences come to life. Participate in virtual events, share your ideas, and be part of a vibrant online community. Experience the future of social interaction through technology.
        </p>
        <div class="flex flex-col sm:flex-row gap-4">
          <a
            href="https://discord.gg/3dSeCq47nc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Join the Lyra Social Group Discord community (opens in a new tab)"
            class="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-[#A033ED] hover:bg-[#8e2cd4] text-white font-semibold shadow-lg shadow-[#A033ED]/30 transition-all transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d12]"
          >
            Join Our Discord
          </a>
          <a
            href="mailto:contactme@Lyrasocialgroup.tech"
            class="inline-flex items-center justify-center px-8 py-3 rounded-xl border border-[#A033ED]/60 hover:bg-[#A033ED]/10 text-white font-semibold transition-all transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d12]"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>

    <!-- Mission Banner Section -->
    <section class="py-12 px-6 rounded-2xl bg-[#13131a] lsg-glow-border text-center max-w-7xl mx-auto space-y-4">
      <h2 class="text-2xl md:text-3xl font-bold text-white tracking-wide">
        Connecting worlds, inspiring creativity, and building tomorrow's community today.
      </h2>
      <p class="text-[#A033ED] font-medium tracking-wide uppercase text-sm">Join the movement now!</p>
    </section>

    <!-- Discord Community + Live Activity -->
    <section aria-labelledby="discord-community-heading" class="max-w-7xl mx-auto px-4">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div class="space-y-5 text-center lg:text-left">
          <h2 id="discord-community-heading" class="text-3xl font-extrabold text-white tracking-tight">
            Hang out with us on Discord
          </h2>
          <p class="text-gray-300 text-lg leading-relaxed">
            The Lyra Social Group Discord is our community hub for VRChat hangouts, creator chat, events, and updates. Join in, see who is online, and help us build the space from the ground up.
          </p>
          <div>
            <a
              href="https://discord.gg/3dSeCq47nc"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join the Lyra Social Group Discord community (opens in a new tab)"
              class="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-[#A033ED] hover:bg-[#8e2cd4] text-white font-semibold shadow-lg shadow-[#A033ED]/30 transition-all transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d12]"
            >
              Join Discord
            </a>
          </div>
        </div>
        <DiscordInviteCard />
      </div>
    </section>

    <!-- FAQ Section -->
    <section id="faq" class="max-w-4xl mx-auto px-4 space-y-8">
      <h2 class="text-3xl font-extrabold text-center text-white">Frequently Asked Questions</h2>

      <div class="space-y-4">
        <!-- FAQ Item 1 -->
        <div 
          @click="toggleFaq(0)" 
          class="p-6 rounded-xl bg-[#13131a] lsg-glow-border space-y-2 cursor-pointer transition-all"
        >
          <div class="flex justify-between items-center">
            <h3 class="text-lg font-bold text-white">Is prior experience with VR or digital platforms required to join?</h3>
            <span class="text-[#A033ED] transform transition-transform" :class="{ 'rotate-180': openFaq === 0 }">▲</span>
          </div>
          <p v-show="openFaq === 0" class="text-gray-300 text-sm pt-2">
            No prior experience is necessary. We welcome beginners and provide guidance to help new members navigate our platforms.
          </p>
        </div>

        <!-- FAQ Item 2 -->
        <div 
          @click="toggleFaq(1)" 
          class="p-6 rounded-xl bg-[#13131a] lsg-glow-border space-y-3 cursor-pointer transition-all"
        >
          <div class="flex justify-between items-center">
            <h3 class="text-lg font-bold text-white">How can I join Lyra Social Group?</h3>
            <span class="text-[#A033ED] transform transition-transform" :class="{ 'rotate-180': openFaq === 1 }">▲</span>
          </div>
          <div v-show="openFaq === 1" class="space-y-3 pt-2" @click.stop>
            <p class="text-gray-300 text-sm">
              You can join Lyra Social Group by signing up on our website and participating in our digital spaces such as Discord and VRChat. The easiest place to start is our Discord server.
            </p>
            <div>
              <a 
                href="https://discord.gg/3dSeCq47nc" 
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Join the Lyra Social Group Discord community (opens in a new tab)"
                class="inline-block px-4 py-2 rounded-lg bg-[#A033ED] hover:bg-[#8e2cd4] text-white text-xs font-semibold shadow transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131a]"
              >
                Join Discord
              </a>
            </div>
          </div>
        </div>

        <!-- FAQ Item 3 -->
        <div 
          @click="toggleFaq(2)" 
          class="p-6 rounded-xl bg-[#13131a] lsg-glow-border space-y-2 cursor-pointer transition-all"
        >
          <div class="flex justify-between items-center">
            <h3 class="text-lg font-bold text-white">What age groups is Lyra Social Group suitable for?</h3>
            <span class="text-[#A033ED] transform transition-transform" :class="{ 'rotate-180': openFaq === 2 }">▲</span>
          </div>
          <p v-show="openFaq === 2" class="text-gray-300 text-sm pt-2">
            Our community is designed for adults and young adults interested in digital culture, technology, and virtual events. Specific events may have age restrictions.
          </p>
        </div>

        <!-- FAQ Item 4 -->
        <div 
          @click="toggleFaq(3)" 
          class="p-6 rounded-xl bg-[#13131a] lsg-glow-border space-y-2 cursor-pointer transition-all"
        >
          <div class="flex justify-between items-center">
            <h3 class="text-lg font-bold text-white">What kind of virtual events and activities do you host?</h3>
            <span class="text-[#A033ED] transform transition-transform" :class="{ 'rotate-180': openFaq === 3 }">▲</span>
          </div>
          <p v-show="openFaq === 3" class="text-gray-300 text-sm pt-2">
            We host a variety of community gatherings, social hangouts, and interactive events primarily centered around VRChat environments, creative streams, and digital media sharing.
          </p>
        </div>

        <!-- FAQ Item 5 -->
        <div 
          @click="toggleFaq(4)" 
          class="p-6 rounded-xl bg-[#13131a] lsg-glow-border space-y-2 cursor-pointer transition-all"
        >
          <div class="flex justify-between items-center">
            <h3 class="text-lg font-bold text-white">How can content creators or developers collaborate with LSG?</h3>
            <span class="text-[#A033ED] transform transition-transform" :class="{ 'rotate-180': openFaq === 4 }">▲</span>
          </div>
          <p v-show="openFaq === 4" class="text-gray-300 text-sm pt-2">
            We are always open to collaborating with fellow creators, developers, and artists! Email us at
            <a href="mailto:contactme@Lyrasocialgroup.tech" class="text-[#A033ED] hover:text-purple-300 underline underline-offset-2" @click.stop>contactme@Lyrasocialgroup.tech</a>
            or chat with us in our
            <a href="https://discord.gg/3dSeCq47nc" target="_blank" rel="noopener noreferrer" class="text-[#A033ED] hover:text-purple-300 underline underline-offset-2" @click.stop>community Discord<span class="sr-only"> (opens in a new tab)</span></a>
            to pitch ideas or partnership opportunities, and see who is already part of the program on our
            <NuxtLink to="/creators" class="text-[#A033ED] hover:text-purple-300 underline underline-offset-2" @click.stop>Creators page</NuxtLink>.
          </p>
        </div>

        <!-- FAQ Item 6 -->
        <div 
          @click="toggleFaq(5)" 
          class="p-6 rounded-xl bg-[#13131a] lsg-glow-border space-y-2 cursor-pointer transition-all"
        >
          <div class="flex justify-between items-center">
            <h3 class="text-lg font-bold text-white">Do I need a VR headset to participate in the community?</h3>
            <span class="text-[#A033ED] transform transition-transform" :class="{ 'rotate-180': openFaq === 5 }">▲</span>
          </div>
          <p v-show="openFaq === 5" class="text-gray-300 text-sm pt-2">
            Not at all! While many of our members enjoy exploring virtual spaces via VR, a large portion of our community also participates through desktop mode, community text channels, streams, and our social platforms.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>