import { env } from '$env/dynamic/private';

const PRIMARY_KOIOS = () => env.KOIOS_API_URL || 'https://koios.tosidrop.me/api/v1';
const FALLBACK_KOIOS = 'https://api.koios.rest/api/v1';

const ALLOWED_PATHS = new Set([
	'tip',
	'pool_info',
	'pool_delegators_history',
	'pool_blocks',
	'pool_history',
	'account_info',
	'account_assets',
	'address_info',
	'epoch_params',
	'tx_info',
	'datum_info',
	'asset_addresses',
	'submittx',
	'blocks'
]);

function getRoot(path) {
	return (path || '').split('/')[0];
}

async function proxy(path, request) {
	const root = getRoot(path);
	if (!ALLOWED_PATHS.has(root)) {
		return new Response(JSON.stringify({ error: 'Not found' }), {
			status: 404,
			headers: { 'content-type': 'application/json' }
		});
	}

	const search = new URL(request.url).search;
	const incomingType = request.headers.get('content-type');
	const contentType = incomingType || (root === 'submittx' ? 'application/cbor' : 'application/json');

	const headers = {
		Accept: 'application/json'
	};

	let bodyBuffer;
	if (request.method !== 'GET' && request.method !== 'HEAD') {
		headers['Content-Type'] = contentType;
		bodyBuffer = await request.arrayBuffer();
	}

	const bases = [PRIMARY_KOIOS()];
	if (!bases.includes(FALLBACK_KOIOS)) {
		bases.push(FALLBACK_KOIOS);
	}

	let lastResponse = null;
	for (const baseUrl of bases) {
		const targetUrl = `${baseUrl}/${path}${search}`;
		try {
			const response = await fetch(targetUrl, {
				method: request.method,
				headers,
				body: bodyBuffer ? bodyBuffer.slice(0) : undefined,
				signal: AbortSignal.timeout(15000)
			});
			if (response.ok || response.status < 500 || baseUrl === bases[bases.length - 1]) {
				const respHeaders = {
					'content-type': response.headers.get('content-type') || 'application/json'
				};
				if (root === 'submittx' || request.method !== 'GET') {
					respHeaders['cache-control'] = 'no-store';
				}
				return new Response(response.body, {
					status: response.status,
					headers: respHeaders
				});
			}
			lastResponse = response;
		} catch (err) {
			if (baseUrl === bases[bases.length - 1]) {
				console.error('Koios proxy error:', err.message);
				return new Response(JSON.stringify({ error: 'Upstream request failed' }), {
					status: 502,
					headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
				});
			}
		}
	}

	return new Response(lastResponse?.body ?? JSON.stringify({ error: 'Upstream request failed' }), {
		status: lastResponse?.status ?? 502,
		headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
	});
}

export async function GET({ params, request }) {
	return proxy(params.path, request);
}

export async function POST({ params, request }) {
	return proxy(params.path, request);
}
