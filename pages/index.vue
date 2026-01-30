<script setup lang="ts">
definePageMeta({
  layout: 'blank'
});

const loginForm = reactive({
  username: '',
  password: '',
  twoFactorCode: '',
  isRegister: false
});

const show2FA = ref(false);
const errorMsg = ref('');
const router = useRouter();

const handleAuth = async () => {
  errorMsg.value = '';
  try {
    const endpoint = loginForm.isRegister ? '/api/auth/register' : '/api/auth/login';
    const body: any = { username: loginForm.username, password: loginForm.password };
    
    if (show2FA.value) {
      body.twoFactorCode = loginForm.twoFactorCode;
    }

    const res: any = await $fetch(endpoint, {
      method: 'POST',
      body
    });

    if (res.require2fa) {
      show2FA.value = true;
      errorMsg.value = 'Security Check: Please enter code.';
      return; // Stop here, wait for user to enter code
    }

    // Redirect to dashboard
    router.push('/dashboard');
  } catch (err: any) {
    errorMsg.value = err.data?.statusMessage || 'Authentication failed';
  }
};

// Generate 50+ Testimonials
const testimonials = Array.from({ length: 52 }, (_, i) => ({
  id: i,
  name: `User ${i + 453}`,
  quote: [
    "Smart AI Investing changed my life! The ROI is incredible.",
    "I was skeptical at first, but the payouts are real. Highly recommend.",
    "Best investment platform I've used in years. Secure and fast.",
    "The Bitcoin payment process was smooth. Admin approved quickly.",
    "I love the daily returns. My portfolio has grown 200% in a month!",
    "Customer service is top notch. They helped me with my deposit.",
    "Finally, a legit platform for crypto investment.",
    "The $50 access fee is nothing compared to the profits I've made.",
    "Withdrawals are seamless once you hit the threshold.",
    "Professional and reliable. 5 stars!"
  ][i % 10],
  amount: `$${(Math.random() * 50000 + 2000).toFixed(2)}`
}));
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <!-- Hero / Login Section -->
    <section class="flex-grow flex flex-col md:flex-row">
      <!-- Left: Branding & Testimonial Highlight -->
      <div class="w-full md:w-1/2 bg-gradient-to-br from-blue-900 to-slate-900 text-white p-12 flex flex-col justify-center items-center text-center relative overflow-hidden">
        <div class="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div class="relative z-10">
          <h1 class="text-5xl font-bold mb-4"><span class="text-green-400">Smart AI</span> Investing</h1>
          <p class="text-xl text-blue-100 mb-8">Professional Investment Management</p>
          <div class="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 max-w-md mx-auto">
            <p class="italic text-lg">"{{ testimonials[0].quote }}"</p>
            <p class="font-bold mt-4 text-green-300">- {{ testimonials[0].name }}</p>
            <p class="text-sm opacity-75">Profit: {{ testimonials[0].amount }}</p>
          </div>
        </div>
      </div>

      <!-- Right: Login Form -->
      <div class="w-full md:w-1/2 bg-white flex flex-col justify-center items-center p-8 md:p-12">
        <div class="w-full max-w-md">
          <h2 class="text-3xl font-bold text-slate-800 mb-2">{{ loginForm.isRegister ? 'Join Membership' : 'Member Login' }}</h2>
          <p class="text-slate-500 mb-8">
            {{ loginForm.isRegister ? 'Start your journey with a $50 access fee.' : 'Welcome back to your portfolio.' }}
          </p>

          <form @submit.prevent="handleAuth" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Username</label>
              <input v-model="loginForm.username" type="text" required class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Enter username">
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input v-model="loginForm.password" type="password" required class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Enter password">
            </div>

            <div v-if="show2FA">
              <label class="block text-sm font-medium text-slate-700 mb-1">Security Code (2FA)</label>
              <input v-model="loginForm.twoFactorCode" type="text" class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Enter 6-digit code">
              <p class="text-xs text-slate-400 mt-1">Hint: Use 123456</p>
            </div>
            
            <div v-if="errorMsg" class="p-3 bg-red-50 text-red-600 rounded-md text-sm border border-red-200">
              {{ errorMsg }}
            </div>

            <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5">
              {{ loginForm.isRegister ? 'Create Account' : 'Secure Login' }}
            </button>
          </form>

          <div class="mt-6 text-center">
            <button @click="loginForm.isRegister = !loginForm.isRegister" class="text-blue-600 hover:underline text-sm font-medium">
              {{ loginForm.isRegister ? 'Already a member? Login here' : 'New user? Register now' }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Slider/Grid -->
    <section class="bg-slate-50 py-16 border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-6">
        <h3 class="text-2xl font-bold text-center text-slate-800 mb-12">Trusted by Investors Worldwide</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="t in testimonials.slice(0, 9)" :key="t.id" class="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div class="flex items-center mb-4">
              <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold mr-3">
                {{ t.name.charAt(0) }}
              </div>
              <div>
                <p class="font-bold text-slate-800 text-sm">{{ t.name }}</p>
                <p class="text-xs text-green-600 font-medium">Earned {{ t.amount }}</p>
              </div>
            </div>
            <p class="text-slate-600 text-sm italic">"{{ t.quote }}"</p>
          </div>
        </div>
        
        <!-- Marquee / Slider effect for the rest (simplified as a scrolling container) -->
        <div class="mt-12 overflow-x-auto pb-6 whitespace-nowrap mask-linear">
           <div class="inline-flex space-x-6">
             <div v-for="t in testimonials.slice(9)" :key="t.id" class="w-72 bg-white p-5 rounded-lg shadow-sm border border-slate-100 whitespace-normal inline-block">
                <p class="font-bold text-slate-800 text-xs mb-1">{{ t.name }}</p>
                <p class="text-xs text-slate-500 mb-2">Profit: <span class="text-green-600">{{ t.amount }}</span></p>
                <p class="text-slate-600 text-xs">"{{ t.quote }}"</p>
             </div>
           </div>
        </div>

      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-slate-900 text-slate-400 py-8 text-center border-t border-slate-800">
      <div class="container mx-auto px-6">
        <p class="text-2xl font-bold text-white mb-2">+1 (639) 413-5309</p>
        <p class="text-sm mb-4">Official Contact</p>
        <div class="border-t border-slate-800 my-4 w-16 mx-auto"></div>
        <p class="text-xs text-slate-500">Created in 2022</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.mask-linear {
  -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
  mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
}
</style>