export function load({ locals, cookies }) {

	const v = Number(cookies.get('garsas'));
	return {
		user: locals.user
			? { name: locals.user.name, username: locals.user.username, zodiac: locals.user.zodiac, role: locals.user.role }
			: null,
		
		garsas: Number.isFinite(v) && v >= 0  && v <= 1 ? v : 0
	};
}