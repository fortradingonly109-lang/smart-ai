<script setup lang="ts">
definePageMeta({
  layout: 'dashboard',
  middleware: 'auth' // Global middleware checks role too, but good to be explicit
});

const { data, refresh } = await useFetch('/api/admin/data');
const activeTab = ref('pending');
const selectedProof = ref<string | null>(null);

const handleAction = async (txId: string, action: 'approve' | 'reject') => {
  if (!confirm(`Are you sure you want to ${action} this transaction?`)) return;
  
  try {
    await $fetch('/api/admin/transaction', {
      method: 'POST',
      body: { transactionId: txId, action }
    });
    refresh();
  } catch (e) {
    alert('Action failed');
  }
};
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-slate-800 mb-6">Admin Dashboard</h1>

    <!-- Tabs -->
    <div class="flex border-b border-slate-200 mb-6">
      <button 
        @click="activeTab = 'pending'" 
        :class="{'border-blue-600 text-blue-600': activeTab === 'pending', 'border-transparent text-slate-500': activeTab !== 'pending'}"
        class="pb-3 px-4 text-sm font-medium border-b-2 transition"
      >
        Pending Requests <span v-if="data?.transactions?.length" class="bg-red-500 text-white px-2 py-0.5 rounded-full text-xs ml-2">{{ data.transactions.length }}</span>
      </button>
      <button 
        @click="activeTab = 'users'" 
        :class="{'border-blue-600 text-blue-600': activeTab === 'users', 'border-transparent text-slate-500': activeTab !== 'users'}"
        class="pb-3 px-4 text-sm font-medium border-b-2 transition"
      >
        All Users
      </button>
    </div>

    <!-- Pending Transactions -->
    <div v-if="activeTab === 'pending'">
      <div v-if="!data?.transactions?.length" class="p-8 text-center text-slate-500 bg-white rounded-xl shadow-sm border border-slate-100">
        No pending transactions.
      </div>
      <div v-else class="space-y-4">
        <div v-for="tx in data.transactions" :key="tx.id" class="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center">
          <div class="mb-4 md:mb-0">
            <div class="flex items-center gap-2 mb-1">
               <span :class="{'bg-purple-100 text-purple-700': tx.type === 'fee', 'bg-blue-100 text-blue-700': tx.type === 'deposit'}" class="px-2 py-1 text-xs font-bold rounded uppercase">
                 {{ tx.type }}
               </span>
               <span class="text-sm text-slate-500">{{ new Date(tx.date).toLocaleString() }}</span>
            </div>
            <p class="font-bold text-slate-800">User: {{ tx.username }}</p>
            <p class="text-sm text-slate-600">Amount: <strong>${{ tx.amount }}</strong> via {{ tx.method }}</p>
            <p class="text-xs text-slate-400 font-mono">{{ tx.details }}</p>
          </div>
          
          <div class="flex items-center gap-3">
            <button @click="selectedProof = tx.proof" class="px-4 py-2 text-sm font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded">
              View Proof
            </button>
            <button @click="handleAction(tx.id, 'reject')" class="px-4 py-2 text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded">
              Reject
            </button>
            <button @click="handleAction(tx.id, 'approve')" class="px-4 py-2 text-sm font-bold text-white bg-green-600 hover:bg-green-700 rounded shadow">
              Approve
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Users List -->
    <div v-if="activeTab === 'users'" class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <table class="w-full text-left text-sm text-slate-600">
        <thead class="bg-slate-50 text-slate-500 font-medium">
          <tr>
            <th class="p-4">Username</th>
            <th class="p-4">Status</th>
            <th class="p-4">Role</th>
            <th class="p-4">Balance</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="u in data?.users" :key="u.id" class="border-t border-slate-100">
            <td class="p-4 font-bold">{{ u.username }}</td>
            <td class="p-4">
              <span :class="{
                'bg-green-100 text-green-700': u.status === 'active',
                'bg-yellow-100 text-yellow-700': u.status === 'pending_fee',
                'bg-slate-100 text-slate-700': u.status === 'new'
              }" class="px-2 py-1 rounded text-xs font-bold uppercase">{{ u.status }}</span>
            </td>
            <td class="p-4">{{ u.role }}</td>
            <td class="p-4">${{ u.balance }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Image Modal -->
    <div v-if="selectedProof" class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" @click.self="selectedProof = null">
      <div class="relative bg-white p-2 rounded max-w-3xl max-h-screen overflow-auto">
        <button @click="selectedProof = null" class="absolute top-2 right-2 text-black bg-white rounded-full p-1 shadow font-bold">✕</button>
        <img :src="selectedProof" class="max-w-full h-auto" />
      </div>
    </div>

  </div>
</template>
