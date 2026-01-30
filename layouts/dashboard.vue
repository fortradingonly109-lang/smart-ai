<script setup>
const router = useRouter();

const logout = async () => {
  await $fetch('/api/auth/logout', { method: 'POST' });
  router.push('/');
};

const user = useState('user', () => ({ role: 'user', username: '' }));
const { data } = await useFetch('/api/user');
if (data.value) {
  user.value = data.value.user;
}
</script>

<template>
  <div class="flex h-screen bg-slate-50 font-sans">
    <!-- Sidebar -->
    <aside class="w-64 bg-slate-900 text-white flex flex-col shadow-xl z-20">
      <div class="p-6 border-b border-slate-800">
        <h1 class="text-2xl font-bold"><span class="text-green-400">Smart</span> AI</h1>
        <p class="text-xs text-slate-400 mt-1">Investing Dashboard</p>
      </div>

      <nav class="flex-grow p-4 space-y-2">
        <div v-if="user.role === 'admin'" class="mb-6">
           <p class="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Admin</p>
           <NuxtLink to="/admin" class="flex items-center px-4 py-3 text-slate-300 hover:bg-slate-800 rounded-lg transition" active-class="bg-blue-600 text-white shadow-lg">
            <span>Admin Panel</span>
          </NuxtLink>
        </div>

        <p class="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Menu</p>
        <NuxtLink to="/dashboard" class="flex items-center px-4 py-3 text-slate-300 hover:bg-slate-800 rounded-lg transition" active-class="bg-blue-600 text-white shadow-lg">
          <span>Overview</span>
        </NuxtLink>
        <NuxtLink to="/dashboard/invest" class="flex items-center px-4 py-3 text-slate-300 hover:bg-slate-800 rounded-lg transition" active-class="bg-blue-600 text-white shadow-lg">
          <span>Investment Plans</span>
        </NuxtLink>
        <NuxtLink v-if="(user.balance >= 10000) || user.role === 'admin'" to="/dashboard/withdraw" class="flex items-center px-4 py-3 text-slate-300 hover:bg-slate-800 rounded-lg transition" active-class="bg-blue-600 text-white shadow-lg">
          <span>Withdrawal</span>
        </NuxtLink>
      </nav>

      <div class="p-4 border-t border-slate-800">
        <div class="flex items-center mb-4 px-2">
          <div class="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold text-slate-900 mr-3">
            {{ user.username.charAt(0).toUpperCase() }}
          </div>
          <div>
             <p class="text-sm font-bold text-white">{{ user.username }}</p>
             <p class="text-xs text-green-400">{{ user.role === 'admin' ? 'Administrator' : 'Verified Investor' }}</p>
          </div>
        </div>
        <button @click="logout" class="w-full text-sm text-center py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition">
          Sign Out
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-grow overflow-auto relative">
      <header class="bg-white shadow-sm p-6 sticky top-0 z-10 flex justify-between items-center">
        <h2 class="text-xl font-bold text-slate-800">Dashboard</h2>
        <div class="flex items-center space-x-4">
           <div class="text-right">
             <p class="text-xs text-slate-500">Current Balance</p>
             <p class="text-xl font-bold text-green-600">${{ user.balance?.toLocaleString() || '0.00' }}</p>
           </div>
        </div>
      </header>
      <div class="p-6 md:p-10">
        <slot />
      </div>
      
      <!-- Footer Note -->
      <div class="p-6 text-center text-slate-400 text-xs">
        &copy; 2022 Smart AI Investing. All rights reserved.
      </div>
    </main>
  </div>
</template>
