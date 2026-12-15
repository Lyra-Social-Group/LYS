<template>
  <div class="max-w-6xl mx-auto space-y-12 py-12 px-6">
    <!-- Header Section -->
    <section class="text-center space-y-4">
      <h1 class="text-3xl md:text-5xl font-extrabold text-white">
        LSG <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#A033ED] to-purple-400">Community Hub</span>
      </h1>
      <p class="text-gray-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
        Welcome to the central station for community discussions, member updates, and digital hangouts.
      </p>
    </section>

    <!-- Main Community Content Area -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left / Main Feed Column -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Join the conversation (the on-site composer was not connected to anything) -->
        <section aria-labelledby="join-conversation-heading" class="p-6 rounded-2xl bg-[#13131a] lsg-glow-border space-y-4">
          <h2 id="join-conversation-heading" class="text-lg font-bold text-white">Join the Conversation</h2>
          <p class="text-gray-300 text-sm leading-relaxed">
            Community discussions, member updates and hangouts happen in our Discord. Hop in, say hello, and share what you are up to.
          </p>
          <div class="flex flex-col sm:flex-row gap-3">
            <a
              href="https://discord.gg/3dSeCq47nc"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center min-h-[44px] px-6 py-2 rounded-xl bg-[#A033ED] hover:bg-[#8e2cd4] text-white font-semibold text-sm transition-all shadow-lg shadow-[#A033ED]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Join Our Discord<span class="sr-only"> (opens in a new tab)</span>
            </a>
            <NuxtLink
              to="/creators"
              class="inline-flex items-center justify-center min-h-[44px] px-6 py-2 rounded-xl border border-[#A033ED]/60 text-gray-200 hover:bg-[#A033ED]/20 hover:text-white font-semibold text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A033ED]"
            >
              Meet Our Creators
            </NuxtLink>
          </div>
        </section>

        <!-- Feed Stream -->
        <div class="space-y-4">
          <!-- Sample Post Item -->
          <div class="p-6 rounded-2xl bg-[#13131a] lsg-glow-border space-y-3">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-full bg-[#A033ED]/20 border border-[#A033ED]/40 flex items-center justify-center overflow-hidden">
                <img src="/logo.png" alt="" width="40" height="40" loading="lazy" decoding="async" class="w-full h-full object-cover" />
              </div>
              <div>
                <h3 class="text-sm font-bold text-white">Lyra</h3>
                <span class="text-xs text-gray-400">Admin</span>
              </div>
            </div>
            <p class="text-gray-300 text-sm leading-relaxed">
              Welcome everyone to the new community portal! Glad to see everyone getting settled in. Drop a line and say hello!
            </p>
          </div>
        </div>
      </div>

      <!-- Right Sidebar: Discord + Guidelines -->
      <div class="space-y-6">
        <DiscordInviteCard />

        <div class="p-6 rounded-2xl bg-[#13131a] lsg-glow-border space-y-4">
          <h2 class="text-xs font-bold text-purple-400 uppercase tracking-wider">Community Guidelines</h2>
          <ul class="text-sm text-gray-300 space-y-2 list-disc list-inside">
            <li class="leading-relaxed">Be respectful to fellow members.</li>
            <li class="leading-relaxed">Keep discussions aligned with our safe space ethos.</li>
            <li class="leading-relaxed">Have fun and explore!</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Community logic and authentication hooks can go here
useSeoMeta({
  title: 'Community Hub | Lyra Social Group',
  description: 'The Lyra Social Group Community Hub: the central station for community discussions, member updates, and digital hangouts.',
  ogTitle: 'Community Hub | Lyra Social Group',
  ogDescription: 'The Lyra Social Group Community Hub: the central station for community discussions, member updates, and digital hangouts.',
  twitterTitle: 'Community Hub | Lyra Social Group',
  twitterDescription: 'The Lyra Social Group Community Hub: the central station for community discussions, member updates, and digital hangouts.'
})
</script>