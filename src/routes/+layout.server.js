export function load({ locals }) {
	return {
		user: locals.user
			? { name: locals.user.name, email: locals.user.email, zodiac: locals.user.zodiac, role: locals.user.role }
			: null
	};
}