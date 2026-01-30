<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});

const user = useState('user');
const threshold = 10000;
const canWithdraw = computed(() => (user.value.balance || 0) >= threshold);
</script>

<template>
  <div class="max-w-2xl mx-auto">
    <h1 class="text-2xl font-bold text-slate-800 mb-6">Withdraw Funds</h1>

    <div v-if="!canWithdraw" class="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center">
      <div class="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>
      <h2 class="text-xl font-bold text-slate-800 mb-2">Withdrawals Locked</h2>
      <p class="text-slate-500 mb-6">
        Withdrawal options are only available for portfolios with a value of <strong>${{ threshold.toLocaleString() }}</strong> or higher.
      </p>
      <div class="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
        <div class="bg-blue-600 h-full transition-all duration-1000" :style="{ width: `${Math.min(((user.value.balance || 0) / threshold) * 100, 100)}%` }"></div>
      </div>
      <p class="text-xs text-slate-400 mt-2">Current Progress: {{ Math.min(((user.value.balance || 0) / threshold) * 100, 100).toFixed(1) }}%</p>
    </div>

    <div v-else class="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
      <h2 class="text-xl font-bold text-green-600 mb-4">Withdrawal Unlocked</h2>
      <p class="text-slate-600 mb-4">You have reached the withdrawal threshold. Please contact your account manager or submit a request below.</p>
      
      <form class="space-y-4">
        <div>
           <label class="block text-sm font-medium text-slate-700 mb-1">Amount</label>
           <input type="number" class="w-full p-3 border border-slate-300 rounded-lg" placeholder="Enter amount">
        </div>
        <div>
           <label class="block text-sm font-medium text-slate-700 mb-1">Wallet Address / Bank Details</label>
           <textarea class="w-full p-3 border border-slate-300 rounded-lg" placeholder="Enter withdrawal details..."></textarea>
        </div>
        <button type="button" class="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg">Submit Request</button>
      </form>
    </div>
  </div>
</template>
