<script>
	import favicon from '$lib/assets/favicon.svg';
	import '../app.css';
	import { onMount } from 'svelte';
	import { authStore } from '$lib/stores/auth.js';
	import { themeStore } from '$lib/stores/theme.js';
	import { localeStore } from '$lib/stores/locale.js';
	import Toast from '$lib/components/Toast.svelte';
	import LocaleSync from '$lib/components/LocaleSync.svelte';
	import ChatWidget from '$lib/components/ChatWidget.svelte';

	let { children } = $props();

	onMount(() => {
		const stopTheme = themeStore.init();
		const stopLocale = localeStore.init();
		const stopAuth = authStore.initSessionListener();
		return () => {
			stopTheme();
			stopLocale();
			if (typeof stopAuth === 'function') stopAuth();
		};
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Toast />
<LocaleSync />
<ChatWidget />
{@render children()}
