<script setup>
useHead({
  title: 'Maid Monday - Lyra Social Group',
  meta: [
    { name: 'description', content: 'Join us every Monday for Maid Monday! Check event rules, community guidelines, and access our VRChat group.' }
  ]
})

const { data: groupData, pending } = await useFetch('/api/group-status')

// Fetch photos from your Google Drive server route
const { data: photos } = await useFetch('/api/drive-photos')
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100 px-6 py-12">
    <div class="max-w-3xl mx-auto space-y-8">
      
      <!-- Header -->
      <div class="border-b border-slate-800 pb-6">
        <h1 class="text-4xl font-extrabold tracking-tight text-pink-400 mb-2">
          Maid Monday <span aria-hidden="true">🌸</span>
        </h1>
        <p class="text-slate-400 text-lg">
          A weekly VRChat event hosted every Monday and 18 plus every tuesday. 
        </p>
      </div>

      <!-- Live Instance Widget Component -->
      <section aria-labelledby="lobbies-heading" class="bg-slate-900 border border-pink-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div class="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl pointer-events-none" aria-hidden="true"></div>

        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="relative flex h-3 w-3" aria-hidden="true">
                <span class="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
              </span>
              <span class="text-xs font-semibold uppercase tracking-wider text-pink-400">Live VRChat Hub</span>
            </div>
            <h2 id="lobbies-heading" class="text-2xl font-bold text-white">Maid Monday Lobbies</h2>
          </div>
          
          <a 
            href="https://vrchat.com/home/group/grp_e8333552-33fd-47be-846b-97648545eb3c" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="Open the Maid Monday VRChat group (opens in a new tab)"
            class="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-pink-600 hover:bg-pink-500 text-white font-semibold rounded-xl shadow-lg transition-all transform motion-safe:hover:-translate-y-0.5 text-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            Open VRChat Group <span class="ml-1" aria-hidden="true">🚪</span>
          </a>
        </div>

        <!-- Dynamic Instance Data Feed -->
        <div class="space-y-3" aria-live="polite" :aria-busy="pending ? 'true' : 'false'">
          <div v-if="pending" class="text-sm text-slate-400 p-4 bg-slate-950/50 rounded-xl border border-slate-800">
            Checking for active lobbies...
          </div>
          
          <ul v-else-if="Array.isArray(groupData) && groupData.length > 0" class="space-y-3" aria-label="Active Maid Monday lobbies">
            <li 
              v-for="instance in groupData" 
              :key="instance.instanceId"
              class="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-950/60 rounded-xl border border-slate-800 gap-4 text-sm"
            >
              <div>
                <p class="font-bold text-white text-base">{{ instance.world?.name || 'Maid Monday Lobby' }}</p>
                <p class="text-xs text-slate-400 mt-0.5">Region: US East | Author: {{ instance.world?.authorName }}</p>
              </div>
              <div class="flex items-center gap-2">
                <span class="px-3 py-1.5 bg-pink-500/20 text-pink-300 rounded-full font-medium text-xs whitespace-nowrap">
                  <span aria-hidden="true">👥</span> {{ instance.memberCount }} / {{ instance.world?.capacity }} players
                </span>

                <!-- Direct VRChat Launch Button -->
                <a 
                  :href="`vrchat://launch?worldId=${instance.world?.id}&ref=${instance.instanceId}`"
                  :aria-label="`Launch VRChat and join ${instance.world?.name || 'this Maid Monday lobby'}`"
                  class="min-h-[44px] px-3 py-1.5 bg-pink-600 hover:bg-pink-500 text-white rounded-lg font-medium text-xs transition-colors flex items-center gap-1.5 whitespace-nowrap shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  <span>Launch VRChat</span> <span aria-hidden="true">🚀</span>
                </a>
              </div>
            </li>
          </ul>

          <div v-else class="text-sm text-slate-400 p-4 bg-slate-950/50 rounded-xl border border-slate-800">
            No active public instances found right now, or lobbies are currently closed. Check back during event hours!
          </div>
        </div>
      </section>

      <!-- Event Details & Guidelines -->
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 class="text-xl font-semibold text-white">How It Works</h2>
        <p class="text-slate-300 leading-relaxed">
          A maid can be given a request as long as it's <strong class="text-pink-400">PG-14</strong>. 
          Maids are fully allowed to deny any request if they are not comfortable with it or simply don't want to do it. Respect boundaries!
        </p>
      </div>

      <!-- Rules Section -->
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 class="text-xl font-semibold text-white">Community Rules</h2>
        <ul class="space-y-3 text-slate-300">
          <li class="flex items-start gap-3">
            <span class="text-pink-400 font-bold" aria-hidden="true">•</span>
            <span>No being rude to others; respect everyone in the community.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-pink-400 font-bold" aria-hidden="true">•</span>
            <span>No gossip or toxic behavior. Anyone caught will receive a warning.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-pink-400 font-bold" aria-hidden="true">•</span>
            <span>Do not bring outside problems into the group.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-pink-400 font-bold" aria-hidden="true">•</span>
            <span><strong>3 warnings</strong> will result in a permanent kick from the group.</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-pink-400 font-bold" aria-hidden="true">•</span>
            <span>Always listen to what an admin tells you; failure to do so results in a warning.</span>
          </li>
        </ul>
      </div>

      <!-- Google Drive Event Gallery Section -->
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 class="text-xl font-semibold text-white">Event Gallery <span aria-hidden="true">📸</span></h2>
        <p class="text-slate-400 text-sm">
          Snapshots from past Maid Monday sessions, synced live from our community drive.
        </p>

        <!-- Gallery Grid -->
        <div v-if="photos && photos.length > 0" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
          <div 
            v-for="photo in photos" 
            :key="photo.id" 
            class="relative group overflow-hidden rounded-xl bg-slate-950 border border-slate-800 flex flex-col"
          >
            <!-- Image Display Container -->
            <div class="w-full h-48 bg-slate-900 overflow-hidden">
              <img 
                :src="photo.url" 
                :alt="photo.name"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
              />
            </div>
            <!-- File Name Footer -->
            <div class="p-3 bg-slate-900/80 border-t border-slate-800/50">
              <p class="text-xs text-slate-300 truncate" :title="photo.name">{{ photo.name }}</p>
            </div>
          </div>
        </div>

        <div v-else class="text-sm text-slate-400 p-4 bg-slate-950/50 rounded-xl border border-slate-800 text-center">
          No photos uploaded to the drive folder yet, or endpoint is pending setup! Drop some images into your shared folder to see them sync here.
        </div>
      </div>

      <!-- Discord Call to Action -->
      <div class="text-center pt-2">
        <a 
          href="https://discord.gg/3dSeCq47nc" 
          target="_blank" 
          rel="noopener noreferrer"
          aria-label="Join the Lyra Social Group Discord community (opens in a new tab)"
          class="inline-block w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg transition-all transform motion-safe:hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          Join Our Discord Server
        </a>
      </div>

    </div>
  </div>
</template>