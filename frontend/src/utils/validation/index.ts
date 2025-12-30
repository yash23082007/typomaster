export const isEmail = (value: string) => /[^\s@]+@[^\s@]+\.[^\s@]+/.test(value);
export const minLength = (value: string, len: number) => value.trim().length >= len;

export const passwordStrength = (value: string) => {
	let score = 0;
	if (value.length >= 6) score += 1;
	if (/[A-Z]/.test(value)) score += 1;
	if (/[a-z]/.test(value)) score += 1;
	if (/[0-9]/.test(value)) score += 1;
	if (/[^A-Za-z0-9]/.test(value)) score += 1;
	return Math.min(score, 4);
};

export const strengthLabel = (score: number) => {
	switch (score) {
		case 0:
		case 1:
			return 'Weak';
		case 2:
			return 'Fair';
		case 3:
			return 'Good';
		default:
			return 'Strong';
	}
};
