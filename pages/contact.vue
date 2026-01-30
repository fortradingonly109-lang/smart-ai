<script setup lang="ts">
definePageMeta({
  layout: 'blank'
});
</script>

<template>
  <div class="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-center p-6 text-white">
    <h1 class="text-4xl font-bold mb-8"><span class="text-green-400">Smart AI</span> Investing</h1>
    
    <div class="bg-white/10 backdrop-blur-md p-10 rounded-2xl border border-white/10 max-w-md w-full">
      <h2 class="text-xl text-blue-200 mb-6 uppercase tracking-widest font-bold">Official Contact</h2>
      
      <p class="text-3xl font-bold text-white mb-2">+1 (639) 413-5309</p>
      <p class="text-slate-400 text-sm">24/7 Support Line</p>

      <div class="mt-8 pt-8 border-t border-white/10">
        <p class="text-xs text-slate-500">
          No email support available. Please call for immediate assistance.
        </p>
      </div>
    </div>
    
    <NuxtLink to="/" class="mt-8 text-slate-500 hover:text-white transition">
      &larr; Back to Home
    </NuxtLink>
  </div>
</template>
