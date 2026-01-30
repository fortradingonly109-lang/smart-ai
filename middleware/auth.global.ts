export default defineNuxtRouteMiddleware(async (to, from) => {
  if (to.path === '/' || to.path.startsWith('/api')) return;

  const { data: user, error } = await useFetch('/api/user');

  if (error.value || !user.value) {
    return navigateTo('/');
  }

  // Check for Access Fee (except if on the payment page itself)
  const status = user.value.user.status;
  if ((status === 'new' || status === 'pending_fee') && to.path !== '/dashboard/pay-fee') {
    return navigateTo('/dashboard/pay-fee');
  }
  
  // Admin route protection
  if (to.path.startsWith('/admin') && user.value.user.role !== 'admin') {
    return navigateTo('/dashboard');
  }
});