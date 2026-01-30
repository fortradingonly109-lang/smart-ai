<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
});

const router = useRouter();
const user = useState('user');

// If already active or pending, redirect
if (user.value.status !== 'new') {
  // If pending, maybe show "Wait for approval"
  // But strictly, the middleware redirects 'new' users here.
  // If 'pending_fee', we might want to show a "Waiting" screen.
}

const handleSuccess = () => {
  // Refresh user state
  window.location.reload(); 
};
</script>

<template>
  <div class="max-w-2xl mx-auto">
    <div v-if="user.status === 'pending_fee'" class="text-center py-20 bg-white rounded-xl shadow-sm border border-slate-100">
      <div class="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h2 class="text-2xl font-bold text-slate-800 mb-2">Payment Under Review</h2>
      <p class="text-slate-500 max-w-md mx-auto">
        We have received your access fee proof. An administrator will review and activate your account shortly.
      </p>
    </div>

    <div v-else>
      <div class="mb-8 text-center">
        <h1 class="text-3xl font-bold text-slate-800 mb-2">One-Time Access Fee</h1>
        <p class="text-slate-500">
          To access the Smart AI Investing platform and exclusive portfolios, a one-time membership fee is required.
        </p>
      </div>
      
      <PaymentForm 
        :amount="50" 
        title="Membership Activation" 
        type="fee" 
        @success="handleSuccess"
      />
    </div>
  </div>
</template>
