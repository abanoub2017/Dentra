<script setup lang="ts">
definePageMeta({
    layout: false,
});

const { t } = useI18n();
const { login } = useAuth();
const localePath = useLocalePath();

const email = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);
const showPassword = ref(false);

async function handleLogin() {
    error.value = '';
    loading.value = true;

    try {
        await login(email.value, password.value);
        await navigateTo(localePath('/dashboard'));
    } catch {
        error.value = t('auth.loginError');
    } finally {
        loading.value = false;
    }
}
</script>

<template>
    <div class="flex min-h-screen bg-background">
        <!-- Branding Panel (hidden on mobile) -->
        <div
            class="hidden lg:flex lg:w-1/2 flex-col items-center justify-center relative overflow-hidden bg-primary px-12">
            <!-- Decorative circles -->
            <div class="absolute -top-20 -inset-s-20 h-72 w-72 rounded-full bg-white/10" />
            <div class="absolute -bottom-16 -inset-e-16 h-56 w-56 rounded-full bg-white/10" />
            <div class="absolute bottom-1/3 inset-s-10 h-32 w-32 rounded-full bg-white/5" />

            <!-- Brand content -->
            <div class="relative z-10 text-center max-w-md">
                <!-- Tooth icon -->
                <div
                    class="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                    <svg class="h-10 w-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path
                            d="M12 2C9.24 2 7 4.24 7 7c0 1.1.45 2.1 1.17 2.83L7 13l1.5 7h1L11 14h2l1.5 6h1L17 13l-1.17-3.17C16.55 9.1 17 8.1 17 7c0-2.76-2.24-5-5-5z" />
                    </svg>
                </div>
                <h1 class="text-4xl font-bold text-white mb-3">Dentra</h1>
                <p class="text-lg text-white/80">{{ t('auth.brandTagline') }}</p>
            </div>
        </div>

        <!-- Login Form Panel -->
        <div class="flex w-full lg:w-1/2 items-center justify-center px-6 py-12">
            <div class="w-full max-w-md">
                <!-- Mobile logo (only on small screens) -->
                <div class="lg:hidden text-center mb-10">
                    <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary">
                        <svg class="h-7 w-7 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor">
                            <path
                                d="M12 2C9.24 2 7 4.24 7 7c0 1.1.45 2.1 1.17 2.83L7 13l1.5 7h1L11 14h2l1.5 6h1L17 13l-1.17-3.17C16.55 9.1 17 8.1 17 7c0-2.76-2.24-5-5-5z" />
                        </svg>
                    </div>
                    <h1 class="text-2xl font-bold text-primary">Dentra</h1>
                </div>

                <!-- Heading -->
                <div class="mb-8">
                    <h2 class="text-2xl font-bold text-foreground">{{ t('auth.welcome') }}</h2>
                    <p class="mt-2 text-muted-foreground">{{ t('auth.subtitle') }}</p>
                </div>

                <!-- Login Card -->
                <Card class="shadow-md rounded-lg dark:shadow-none dark:border-border">
                    <CardContent class="p-6">
                        <form class="space-y-4" @submit.prevent="handleLogin">
                            <!-- Error -->
                            <div v-show="error"
                                class="flex items-center gap-2 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
                                <svg class="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                    <path fill-rule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                                        clip-rule="evenodd" />
                                </svg>
                                {{ error }}
                            </div>

                            <!-- Email -->
                            <div class="space-y-2">
                                <Label for="email" class="text-sm font-semibold">{{ t('auth.email') }}</Label>
                                <Input id="email" v-model="email" type="email" :placeholder="t('auth.email')" required
                                    autocomplete="email" class="h-11 rounded-md" />
                            </div>

                            <!-- Password -->
                            <div class="space-y-2">
                                <Label for="password" class="text-sm font-semibold">{{ t('auth.password') }}</Label>
                                <div class="relative">
                                    <Input id="password" v-model="password" :type="showPassword ? 'text' : 'password'"
                                        :placeholder="t('auth.password')" required autocomplete="current-password"
                                        minlength="6" class="h-11 rounded-md pe-10" />
                                    <button type="button"
                                        class="absolute inset-e-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground transition-colors"
                                        :aria-label="showPassword ? $t('auth.password') : $t('auth.password')"
                                        @click="showPassword = !showPassword">
                                        <!-- Eye open -->
                                        <svg v-if="!showPassword" class="h-5 w-5" viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor" stroke-width="2">
                                            <path
                                                d="M2.062 12.348a1 1 0 010-.696 10.75 10.75 0 0119.876 0 1 1 0 010 .696 10.75 10.75 0 01-19.876 0z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                        <!-- Eye closed -->
                                        <svg v-else class="h-5 w-5" viewBox="0 0 24 24" fill="none"
                                            stroke="currentColor" stroke-width="2">
                                            <path
                                                d="M3.98 8.223A10.477 10.477 0 001.934 12c1.292 4.338 5.31 7.5 10.066 7.5.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Submit -->
                            <Button type="submit" class="w-full h-11 rounded-lg text-base font-semibold mt-2"
                                :disabled="loading">
                                <span v-if="loading"
                                    class="me-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                {{ t('auth.loginButton') }}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <!-- Footer -->
                <p class="mt-6 text-center text-xs text-muted-foreground">
                    &copy; {{ new Date().getFullYear() }} Dentra
                </p>
            </div>
        </div>
    </div>
</template>
