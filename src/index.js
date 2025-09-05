import { tabletojson } from 'tabletojson';

export default {
	async fetch(request, env, ctx) {
		try {
			const url = new URL(request.url);

			if (url.pathname !== '/api') {
				return new Response('Not Found', { status: 404 });
			}

			const params = Object.fromEntries(url.searchParams.entries());
			const { target_url } = params;

			if (!target_url) {
				return new Response('No Target URL Provided!', { status: 404 });
			}

			const tablesAsJson = await tabletojson.convertUrl(target_url);

			if (tablesAsJson && tablesAsJson.length > 0) {
				return jsonResponse(tablesAsJson);
			}

			return new Response('No tables found', { status: 404 });
		} catch (error) {
			console.log(error);

			return jsonResponse(
				{
					error: true,
					message: 'Internal server error',
				},
				500
			);
		}
	},
};

function jsonResponse(data, status = 200) {
	return new Response(JSON.stringify(data, null, 2), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}
