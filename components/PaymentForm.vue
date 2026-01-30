<script setup lang="ts">
const props = defineProps<{
  amount: number | string;
  title: string;
  type: 'fee' | 'deposit';
  planId?: string;
  allowInstallments?: boolean;
}>();

const emit = defineEmits(['success']);

const activeTab = ref('btc'); // btc | card
const selectedCard = ref('Razor');
const cardCode = ref('');
const fileInput = ref<HTMLInputElement | null>(null);
const loading = ref(false);
const error = ref('');
const installAmount = ref<number | null>(null);

const btcAddress = 'bc1qjqmga3se4t9d6aezyyj23wp0krppy3kxy636tt';

const submitPayment = async () => {
  error.value = '';
  if (!fileInput.value?.files?.length) {
    error.value = 'Please upload a screenshot of your payment.';
    return;
  }
  
  if (activeTab.value === 'card' && !cardCode.value) {
    error.value = 'Please enter the card code.';
    return;
  }

  loading.value = true;

  // Simulate file read for "upload"
  const file = fileInput.value.files[0];
  const reader = new FileReader();
  
  reader.onload = async () => {
    try {
      const proofBase64 = reader.result as string;
      const amountToPay = installAmount.value || props.amount;

      await $fetch('/api/transactions/create', {
        method: 'POST',
        body: {
          type: props.type,
          amount: amountToPay,
          planId: props.planId,
          method: activeTab.value === 'btc' ? 'Bitcoin (BTC)' : `${selectedCard.value} Card`,
          details: activeTab.value === 'card' ? cardCode.value : 'BTC Transfer',
          proof: proofBase64
        }
      });
      emit('success');
    } catch (err: any) {
      error.value = err.data?.statusMessage || 'Payment submission failed.';
    } finally {
      loading.value = false;
    }
  };
  
  reader.readAsDataURL(file);
};
</script>

<template>
  <div class="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
    <div class="p-6 border-b border-slate-100 bg-slate-50">
      <h3 class="text-xl font-bold text-slate-800">{{ title }}</h3>
      <p class="text-slate-500 text-sm">Amount to Pay: <span class="text-green-600 font-bold text-lg">${{ amount }}</span></p>
    </div>

    <!-- Tabs -->
    <div class="flex border-b border-slate-100">
      <button 
        @click="activeTab = 'btc'"
        :class="{'border-b-2 border-blue-600 text-blue-600': activeTab === 'btc', 'text-slate-500': activeTab !== 'btc'}"
        class="flex-1 py-4 text-sm font-medium transition hover:bg-slate-50"
      >
        Bitcoin (BTC)
      </button>
      <button 
        @click="activeTab = 'card'"
        :class="{'border-b-2 border-blue-600 text-blue-600': activeTab === 'card', 'text-slate-500': activeTab !== 'card'}"
        class="flex-1 py-4 text-sm font-medium transition hover:bg-slate-50"
      >
        Gift Card / Accepted Card
      </button>
    </div>

    <div class="p-6 space-y-6">
      <!-- Installment Option (Only for investments > $50) -->
      <div v-if="allowInstallments" class="bg-blue-50 p-4 rounded-lg border border-blue-100">
         <label class="block text-sm font-bold text-blue-800 mb-2">Payment Type</label>
         <select class="w-full p-2 border border-blue-200 rounded" @change="installAmount = $event.target.value === 'full' ? null : Number($event.target.value)">
           <option value="full">Full Payment (${{ amount }})</option>
           <option :value="250">Installment - $250 Weekly</option>
           <option :value="100">Installment - $100 Weekly</option>
         </select>
         <p class="text-xs text-blue-600 mt-2" v-if="installAmount">
           You are paying <span class="font-bold">${{ installAmount }}</span> today. Remaining will be tracked.
         </p>
      </div>

      <!-- BTC Content -->
      <div v-if="activeTab === 'btc'" class="text-center space-y-4">
        <div class="bg-slate-100 p-4 rounded-lg break-all font-mono text-sm text-slate-600 select-all border border-slate-200">
          {{ btcAddress }}
        </div>
        <p class="text-xs text-slate-500">
          1. Copy address above.<br>
          2. Send <strong>${{ installAmount || amount }}</strong> in BTC.<br>
          3. Upload confirmation screenshot below.
        </p>
      </div>

      <!-- Card Content -->
      <div v-if="activeTab === 'card'" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Select Card Type</label>
          <select v-model="selectedCard" class="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
            <option>Razor</option>
            <option>Steam</option>
            <option>iTunes/Apple</option>
            <option>Amazon</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Card Code</label>
          <input v-model="cardCode" type="text" placeholder="Enter card code" class="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
        </div>
        <p class="text-xs text-slate-500">
          Upload a clear photo of the card revealing the code.
        </p>
      </div>

      <!-- Upload Section -->
      <div>
        <label class="block text-sm font-bold text-slate-700 mb-2">Transaction Proof (Screenshot)</label>
        <input ref="fileInput" type="file" accept="image/*" class="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition">
      </div>

      <div v-if="error" class="text-red-500 text-sm text-center font-medium">{{ error }}</div>

      <button 
        @click="submitPayment" 
        :disabled="loading"
        class="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span v-if="loading">Processing...</span>
        <span v-else>Confirm Payment</span>
      </button>
    </div>
  </div>
</template>
