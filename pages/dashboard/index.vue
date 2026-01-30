<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});

const user = useState('user');

// Calculate total active investment
const activeInvested = computed(() => {
  return user.value.investments
    ?.filter((i: any) => i.status === 'active')
    .reduce((acc: number, curr: any) => acc + curr.amount, 0) || 0;
});
</script>

<template>
  <div class="space-y-6">
    <!-- Notifications -->
    <div class="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r shadow-sm flex items-start justify-between">
      <div>
        <h4 class="text-blue-800 font-bold text-sm">Upcoming Installment</h4>
        <p class="text-blue-600 text-xs mt-1">Reminder: Your scheduled payment of <span class="font-bold">$250.00</span> for "Pro AI Plan" is due on Feb 05, 2026.</p>
      </div>
      <NuxtLink to="/dashboard/invest" class="text-xs bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700 transition">Pay Now</NuxtLink>
    </div>

    <!-- Installment Tracker -->
    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <div class="flex justify-between items-center mb-4">
        <div>
          <h3 class="text-lg font-bold text-slate-800">Pro AI Plan <span class="text-xs font-normal text-slate-500">(Installment)</span></h3>
          <p class="text-xs text-slate-500">Target: $5,000.00</p>
        </div>
        <div class="text-right">
          <p class="text-green-600 font-bold">$1,250.00 <span class="text-slate-400 font-normal">/ $5,000</span></p>
          <p class="text-xs text-slate-400">25% Paid</p>
        </div>
      </div>
      <div class="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
        <div class="bg-green-500 h-full rounded-full" style="width: 25%"></div>
      </div>
      <p class="text-xs text-slate-400 mt-2">Next payment of $250 adds 5% to your progress.</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <p class="text-slate-500 text-sm font-medium">Total Balance</p>
        <p class="text-3xl font-bold text-slate-800 mt-2">${{ user.balance?.toLocaleString() || '0.00' }}</p>
        <div class="mt-4 text-xs text-green-600 font-bold bg-green-50 inline-block px-2 py-1 rounded">
          +12.5% this week
        </div>
      </div>
      
      <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <p class="text-slate-500 text-sm font-medium">Active Invested</p>
        <p class="text-3xl font-bold text-slate-800 mt-2">${{ activeInvested.toLocaleString() }}</p>
      </div>

      <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <p class="text-slate-500 text-sm font-medium">Total Plans</p>
        <p class="text-3xl font-bold text-slate-800 mt-2">{{ user.investments?.length || 0 }}</p>
      </div>
    </div>

    <!-- Chart Placeholder -->
    <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h3 class="text-lg font-bold text-slate-800 mb-4">Portfolio Growth</h3>
      <div class="h-64 bg-slate-50 rounded-lg flex items-end justify-between px-4 pb-4 border border-slate-100">
         <!-- Mock bars -->
         <div v-for="h in [20, 35, 40, 30, 55, 65, 80, 75, 90, 100]" :style="{ height: h + '%' }" class="w-full mx-1 bg-blue-500 rounded-t opacity-80 hover:opacity-100 transition"></div>
      </div>
      <div class="flex justify-between text-xs text-slate-400 mt-2 px-2">
        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span>
      </div>
    </div>

    <!-- Active Investments -->
    <div class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div class="p-6 border-b border-slate-100">
        <h3 class="text-lg font-bold text-slate-800">Active Investments</h3>
      </div>
      <div v-if="!user.investments || user.investments.length === 0" class="p-8 text-center text-slate-500">
        <p>No active investments found.</p>
        <NuxtLink to="/dashboard/invest" class="text-blue-600 font-bold hover:underline mt-2 inline-block">Start Investing &rarr;</NuxtLink>
      </div>
      <div v-else>
        <table class="w-full text-left text-sm text-slate-600">
          <thead class="bg-slate-50 text-slate-500 font-medium">
            <tr>
              <th class="p-4">Plan</th>
              <th class="p-4">Amount</th>
              <th class="p-4">Date</th>
              <th class="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="inv in user.investments" :key="inv.id" class="border-t border-slate-100 hover:bg-slate-50 transition">
              <td class="p-4 font-bold text-slate-800">{{ inv.planId }} Plan</td>
              <td class="p-4">${{ inv.amount.toLocaleString() }}</td>
              <td class="p-4">{{ new Date(inv.startDate).toLocaleDateString() }}</td>
              <td class="p-4">
                <span class="px-2 py-1 text-xs font-bold rounded bg-green-100 text-green-700 uppercase">Active</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
