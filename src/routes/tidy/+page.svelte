<script lang="ts">
	import Tidy from '#lib/tidy/Tidy.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Tidy Room · Games</title></svelte:head>

<Tidy best={data.best} signedIn={!!data.player} />
