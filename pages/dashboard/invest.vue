<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});

const plans = [
  { id: 'basic', name: 'Basic AI Plan', min: 2000, roi: '5% Daily', duration: '30 Days', desc: 'Perfect for starters.' },
  { id: 'pro', name: 'Pro AI Plan', min: 5000, roi: '7% Daily', duration: '45 Days', desc: 'Enhanced AI algorithms.' },
  { id: 'elite', name: 'Elite AI Plan', min: 10000, roi: '10% Daily', duration: '60 Days', desc: 'Maximum returns.' }
];

const selectedPlan = ref<any>(null);
const showPayment = ref(false);

const selectPlan = (plan: any) => {
  selectedPlan.value = plan;
  showPayment.value = true;
};

const handleSuccess = () => {
  alert('Investment request submitted! Waiting for approval.');
  showPayment.value = false;
  selectedPlan.value = null;
};
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-slate-800 mb-6">Investment Plans</h1>

    <div v-if="!showPayment" class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div v-for="plan in plans" :key="plan.id" class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition">
        <div class="bg-slate-900 p-6 text-center">
          <h3 class="text-xl font-bold text-white">{{ plan.name }}</h3>
          <p class="text-blue-400 font-bold text-2xl mt-2">${{ plan.min.toLocaleString() }}</p>
        </div>
        <div class="p-6 space-y-4">
          <div class="flex justify-between border-b border-slate-100 pb-2">
             <span class="text-slate-500">ROI</span>
             <span class="font-bold text-green-600">{{ plan.roi }}</span>
          </div>
          <div class="flex justify-between border-b border-slate-100 pb-2">
             <span class="text-slate-500">Duration</span>
             <span class="font-bold text-slate-800">{{ plan.duration }}</span>
          </div>
          <p class="text-sm text-slate-500 text-center pt-2">{{ plan.desc }}</p>
          <button @click="selectPlan(plan)" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition">
            Choose Plan
          </button>
        </div>
      </div>
    </div>

    <div v-else>
      <button @click="showPayment = false" class="mb-4 text-sm text-slate-500 hover:text-slate-800 flex items-center">
        &larr; Back to Plans
      </button>
      <PaymentForm 
        :amount="selectedPlan.min" 
        :title="`Invest in ${selectedPlan.name}`" 
        :plan-id="selectedPlan.id"
        type="deposit" 
        :allow-installments="true"
        @success="handleSuccess"
      />
    </div>
  </div>
</template>
