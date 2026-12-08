<template>
  <div class="max-w-xl mx-auto py-12 px-6">
    <div class="p-8 rounded-2xl bg-[#13131a] lsg-glow-border space-y-6">
      <div class="space-y-2 text-center">
        <h1 class="text-2xl md:text-3xl font-bold text-white">Join the Team Roster</h1>
        <p class="text-gray-300 text-sm">
          Fill out your details below to add your profile to the Lyra Social Group team directory.
        </p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label for="join-name" class="block text-xs font-semibold uppercase tracking-wider text-purple-400 mb-1">Display Name</label>
          <input 
            id="join-name"
            v-model="form.name"
            name="name"
            autocomplete="nickname"
            type="text" 
            required 
            placeholder="e.g. Lyra" 
            class="w-full px-4 py-2.5 rounded-xl bg-[#0d0d12] border border-[#A033ED]/40 text-white focus:outline-none focus:border-[#A033ED] text-sm"
          />
        </div>

        <div>
          <label for="join-role" class="block text-xs font-semibold uppercase tracking-wider text-purple-400 mb-1">Role / Title</label>
          <input 
            id="join-role"
            v-model="form.role"
            name="role"
            type="text" 
            required 
            placeholder="e.g. Creator & Streamer" 
            class="w-full px-4 py-2.5 rounded-xl bg-[#0d0d12] border border-[#A033ED]/40 text-white focus:outline-none focus:border-[#A033ED] text-sm"
          />
        </div>

        <div>
          <label for="join-bio" class="block text-xs font-semibold uppercase tracking-wider text-purple-400 mb-1">Bio / Description</label>
          <textarea 
            id="join-bio"
            v-model="form.bio"
            name="bio"
            rows="3" 
            required 
            placeholder="Tell everyone a bit about what you do..." 
            class="w-full px-4 py-2.5 rounded-xl bg-[#0d0d12] border border-[#A033ED]/40 text-white focus:outline-none focus:border-[#A033ED] text-sm"
          ></textarea>
        </div>

        <div>
          <label for="join-avatar-url" class="block text-xs font-semibold uppercase tracking-wider text-purple-400 mb-1">Avatar Image URL</label>
          <input 
            id="join-avatar-url"
            v-model="form.avatarUrl"
            name="avatarUrl"
            autocomplete="photo"
            type="url" 
            placeholder="https://example.com/avatar.png" 
            class="w-full px-4 py-2.5 rounded-xl bg-[#0d0d12] border border-[#A033ED]/40 text-white focus:outline-none focus:border-[#A033ED] text-sm"
          />
        </div>

        <div>
          <label for="join-social-url" class="block text-xs font-semibold uppercase tracking-wider text-purple-400 mb-1">Social Link (Website, Twitch, X, etc.)</label>
          <input 
            id="join-social-url"
            v-model="form.socialUrl"
            name="socialUrl"
            autocomplete="url"
            type="url" 
            placeholder="https://twitch.tv/yourusername" 
            class="w-full px-4 py-2.5 rounded-xl bg-[#0d0d12] border border-[#A033ED]/40 text-white focus:outline-none focus:border-[#A033ED] text-sm"
          />
        </div>

        <button 
          type="submit" 
          class="w-full py-3 rounded-xl bg-[#A033ED] hover:bg-[#8e2cd4] text-white font-semibold text-sm transition-all shadow-lg shadow-[#A033ED]/30 cursor-pointer"
        >
          Submit Profile
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

useSeoMeta({
  title: 'Join the Team Roster | Lyra Social Group',
  description: 'Add your profile to the Lyra Social Group team directory.',
  ogTitle: 'Join the Team Roster | Lyra Social Group',
  ogDescription: 'Add your profile to the Lyra Social Group team directory.',
  twitterTitle: 'Join the Team Roster | Lyra Social Group',
  twitterDescription: 'Add your profile to the Lyra Social Group team directory.',
  robots: 'noindex, follow'
})

const form = reactive({
  name: '',
  role: '',
  bio: '',
  avatarUrl: '',
  socialUrl: ''
})

const handleSubmit = async () => {
  // Here you would post the form data to your backend API endpoint (e.g., /api/team-members)
  try {
    await $fetch('/api/team-members', {
      method: 'POST',
      body: form
    })
    alert('Profile submitted successfully!')
    navigateTo('/our-team')
  } catch (error) {
    console.error('Submission failed', error)
  }
}
</script>